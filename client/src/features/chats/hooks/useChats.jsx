import { useEffect, useMemo, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { io } from "socket.io-client";
import { toast } from "react-toastify";

import { getAccessToken } from "../../../config/authTokens";

import {
  createDirectConversationApi,
  createGroupConversationApi,
  deleteConversationApi,
  getChatUsersApi,
  getConversationsApi,
  getMessagesApi,
  markConversationReadApi,
  sendMessageApi,
  toggleMuteConversationApi,
  togglePinConversationApi,
} from "../api/chatApi";

const getSocketBaseUrl = () => {
  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:4000/api";
  return apiUrl.replace(/\/api\/?$/, "");
};

const DEFAULT_COUNTS = { all: 0, direct: 0, group: 0 };

const useChats = () => {
  const queryClient = useQueryClient();
  const currentUser = useSelector((store) => store.auth.employee);
  const currentUserId = currentUser?._id ?? currentUser?.id ?? null;

  const [activeType, setActiveType] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedConversationId, setSelectedConversationId] = useState(null);
  const [hasDismissedAutoSelect, setHasDismissedAutoSelect] = useState(false);
  const [isNewChatOpen, setIsNewChatOpen] = useState(false);
  const [conversationToDelete, setConversationToDelete] = useState(null);
  const [onlineUserIds, setOnlineUserIds] = useState([]);
  const [socketConnected, setSocketConnected] = useState(false);
  const [typingInfo, setTypingInfo] = useState(null);

  const socketRef = useRef(null);
  const activeConvRef = useRef(null);
  const typingTimerRef = useRef(null);

  const {
    data: convData,
    isPending: isConversationsPending,
    isError: isConversationsError,
    refetch: refetchConversations,
  } = useQuery({
    queryKey: ["chat-conversations", { type: activeType, search }],
    queryFn: () => getConversationsApi({ type: activeType, search }),
    enabled: Boolean(currentUserId),
    staleTime: 15 * 1000,
    placeholderData: (prev) => prev,
  });

  const conversations = useMemo(
    () => convData?.conversations ?? [],
    [convData?.conversations],
  );

  const [isSplitViewport, setIsSplitViewport] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(min-width: 900px)").matches
      : true,
  );

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const mediaQuery = window.matchMedia("(min-width: 900px)");
    const handleChange = (event) => setIsSplitViewport(event.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const activeConversationId = useMemo(() => {
    if (selectedConversationId) {
      return selectedConversationId;
    }
    if (
      !hasDismissedAutoSelect &&
      isSplitViewport &&
      conversations.length > 0
    ) {
      return conversations[0]._id;
    }
    return null;
  }, [
    selectedConversationId,
    hasDismissedAutoSelect,
    isSplitViewport,
    conversations,
  ]);

  activeConvRef.current = activeConversationId;

  const handleSelectConversation = (conversationId) => {
    if (conversationId) {
      setHasDismissedAutoSelect(false);
      setSelectedConversationId(conversationId);
    } else {
      setHasDismissedAutoSelect(true);
      setSelectedConversationId(null);
    }
  };

  const { data: teammates = [], isPending: isUsersLoading } = useQuery({
    queryKey: ["chat-users"],
    queryFn: getChatUsersApi,
    enabled: Boolean(currentUserId) && isNewChatOpen,
    staleTime: 60 * 1000,
  });

  const {
    data: messages = [],
    isPending: isMessagesPending,
    isError: isMessagesError,
    refetch: refetchMessages,
  } = useQuery({
    queryKey: ["chat-messages", activeConversationId],
    queryFn: () => getMessagesApi(activeConversationId),
    enabled: Boolean(activeConversationId),
    staleTime: 10 * 1000,
  });

  // Connect Socket.io with cookie + Bearer token fallback (mobile browsers)
  useEffect(() => {
    if (!currentUserId) return undefined;

    const socket = io(getSocketBaseUrl(), {
      withCredentials: true,
      auth: (cb) => cb({ token: getAccessToken() }),
      transports: ["websocket", "polling"],
    });

    socketRef.current = socket;

    socket.on("connect", () => {
      setSocketConnected(true);
      if (activeConvRef.current) {
        socket.emit("conversation:join", activeConvRef.current);
        if (document.visibilityState === "visible") {
          socket.emit("conversation:read", activeConvRef.current);
        }
      }
    });

    socket.on("disconnect", () => {
      setSocketConnected(false);
    });

    socket.on("presence:update", (ids) => {
      setOnlineUserIds(Array.isArray(ids) ? ids : []);
    });

    socket.on("message:new", ({ conversationId, message }) => {
      if (!conversationId || !message) return;

      const senderId = String(message.sender?._id || message.sender);
      const isIncomingInActiveChat =
        conversationId === activeConvRef.current &&
        senderId !== String(currentUserId) &&
        document.visibilityState === "visible";

      const enrichedMessage = isIncomingInActiveChat
        ? {
            ...message,
            readBy: Array.from(
              new Set([
                ...(message.readBy || []).map((id) => String(id?._id || id)),
                String(currentUserId),
              ]),
            ),
          }
        : message;

      queryClient.setQueryData(["chat-messages", conversationId], (prev) => {
        if (!Array.isArray(prev)) return prev;
        if (prev.some((m) => m._id === enrichedMessage._id)) return prev;
        return [...prev, enrichedMessage];
      });

      if (isIncomingInActiveChat) {
        socket.emit("conversation:read", conversationId);
      }

      queryClient.invalidateQueries({ queryKey: ["chat-conversations"] });
    });

    socket.on("messages:read", ({ conversationId, readerId }) => {
      if (!conversationId || !readerId) return;
      const normalizedReader = String(readerId);

      queryClient.setQueryData(["chat-messages", conversationId], (prev) => {
        if (!Array.isArray(prev)) return prev;
        return prev.map((msg) => {
          const existing = (msg.readBy || []).map((id) =>
            String(id?._id || id),
          );
          if (existing.includes(normalizedReader)) return msg;
          return {
            ...msg,
            readBy: [...existing, normalizedReader],
          };
        });
      });

      queryClient.invalidateQueries({ queryKey: ["chat-conversations"] });
    });

    socket.on("conversation:new", () => {
      queryClient.invalidateQueries({ queryKey: ["chat-conversations"] });
    });

    socket.on("conversation:deleted", ({ conversationId }) => {
      if (!conversationId) return;
      queryClient.removeQueries({
        queryKey: ["chat-messages", conversationId],
      });
      setSelectedConversationId((prev) =>
        prev === conversationId ? null : prev,
      );
      queryClient.invalidateQueries({ queryKey: ["chat-conversations"] });
    });

    socket.on("typing:start", ({ conversationId, userId, name }) => {
      if (
        conversationId === activeConvRef.current &&
        String(userId) !== String(currentUserId)
      ) {
        setTypingInfo({ conversationId, name });
      }
    });

    socket.on("typing:stop", ({ conversationId }) => {
      setTypingInfo((prev) =>
        prev?.conversationId === conversationId ? null : prev,
      );
    });

    return () => {
      clearTimeout(typingTimerRef.current);
      socket.disconnect();
      socketRef.current = null;
    };
  }, [currentUserId, queryClient]);

  // Join/leave active conversation room & mark messages as read
  useEffect(() => {
    const socket = socketRef.current;
    setTypingInfo(null);

    if (!activeConversationId) return undefined;

    if (socket) {
      socket.emit("conversation:join", activeConversationId);
      socket.emit("conversation:read", activeConversationId);
    } else {
      markConversationReadApi(activeConversationId).catch(() => {});
    }
    queryClient.invalidateQueries({ queryKey: ["chat-conversations"] });

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible" && activeConvRef.current) {
        if (socketRef.current?.connected) {
          socketRef.current.emit("conversation:read", activeConvRef.current);
        } else {
          markConversationReadApi(activeConvRef.current).catch(() => {});
        }
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (socket) {
        socket.emit("conversation:leave", activeConversationId);
      }
    };
  }, [activeConversationId, queryClient]);

  const directMutation = useMutation({
    mutationKey: ["create-direct-chat"],
    mutationFn: createDirectConversationApi,
    onSuccess: (conversation) => {
      queryClient.invalidateQueries({ queryKey: ["chat-conversations"] });
      handleSelectConversation(conversation._id);
      setActiveType("all");
      setIsNewChatOpen(false);
    },
    onError: (err) => {
      toast.error(
        err?.response?.data?.message || "Failed to start conversation.",
      );
    },
  });

  const groupMutation = useMutation({
    mutationKey: ["create-group-chat"],
    mutationFn: createGroupConversationApi,
    onSuccess: (conversation) => {
      queryClient.invalidateQueries({ queryKey: ["chat-conversations"] });
      handleSelectConversation(conversation._id);
      setActiveType("all");
      setIsNewChatOpen(false);
      toast.success(`Group "${conversation.name}" created.`);
    },
    onError: (err) => {
      toast.error(
        err?.response?.data?.message || "Failed to create group chat.",
      );
    },
  });

  const sendMutation = useMutation({
    mutationKey: ["send-chat-message"],
    mutationFn: sendMessageApi,
    onSuccess: (savedMessage, variables) => {
      queryClient.setQueryData(
        ["chat-messages", variables.conversationId],
        (prev) => {
          const list = Array.isArray(prev) ? prev : [];
          if (list.some((m) => m._id === savedMessage._id)) return list;
          return [...list, savedMessage];
        },
      );
      queryClient.invalidateQueries({ queryKey: ["chat-conversations"] });
    },
    onError: (err) => {
      toast.error(err?.response?.data?.message || "Failed to send message.");
    },
  });

  const pinMutation = useMutation({
    mutationKey: ["toggle-pin-chat"],
    mutationFn: togglePinConversationApi,
    onSuccess: (result) => {
      queryClient.invalidateQueries({ queryKey: ["chat-conversations"] });
      toast.success(result?.isPinned ? "Chat pinned." : "Chat unpinned.");
    },
    onError: (err) => {
      toast.error(
        err?.response?.data?.message || "Failed to update pin status.",
      );
    },
  });

  const muteMutation = useMutation({
    mutationKey: ["toggle-mute-chat"],
    mutationFn: toggleMuteConversationApi,
    onSuccess: (result) => {
      queryClient.invalidateQueries({ queryKey: ["chat-conversations"] });
      toast.success(
        result?.isMuted
          ? "Chat notifications muted."
          : "Chat notifications unmuted.",
      );
    },
    onError: (err) => {
      toast.error(
        err?.response?.data?.message || "Failed to update mute status.",
      );
    },
  });

  const deleteMutation = useMutation({
    mutationKey: ["delete-chat"],
    mutationFn: deleteConversationApi,
    onSuccess: (result) => {
      const deletedId = result?.conversationId;
      if (deletedId) {
        queryClient.removeQueries({ queryKey: ["chat-messages", deletedId] });
      }
      setConversationToDelete(null);
      setSelectedConversationId((prev) => (prev === deletedId ? null : prev));
      queryClient.invalidateQueries({ queryKey: ["chat-conversations"] });
      toast.success("Conversation deleted.");
    },
    onError: (err) => {
      toast.error(
        err?.response?.data?.message || "Failed to delete conversation.",
      );
    },
  });

  const handleConfirmDeleteConversation = () => {
    if (!conversationToDelete?._id || deleteMutation.isPending) return;
    deleteMutation.mutate(conversationToDelete._id);
  };

  const emitTyping = () => {
    const socket = socketRef.current;
    if (!socket || !activeConversationId) return;

    socket.emit("typing:start", { conversationId: activeConversationId });
    clearTimeout(typingTimerRef.current);
    typingTimerRef.current = setTimeout(() => {
      socket.emit("typing:stop", { conversationId: activeConversationId });
    }, 1500);
  };

  const handleSendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed || !activeConversationId || sendMutation.isPending) return;

    if (socketRef.current) {
      socketRef.current.emit("typing:stop", {
        conversationId: activeConversationId,
      });
    }

    sendMutation.mutate({
      conversationId: activeConversationId,
      text: trimmed,
    });
  };

  const counts = convData?.counts ?? DEFAULT_COUNTS;

  const selectedConversation = useMemo(
    () =>
      conversations.find((c) => c._id === activeConversationId) ?? null,
    [conversations, activeConversationId],
  );

  const onlineSet = useMemo(() => new Set(onlineUserIds), [onlineUserIds]);

  return {
    currentUserId,
    conversations,
    counts,
    activeType,
    setActiveType,
    search,
    setSearch,
    selectedConversationId: activeConversationId,
    setSelectedConversationId: handleSelectConversation,
    selectedConversation,
    messages,
    isConversationsLoading: isConversationsPending && !convData,
    isConversationsError: isConversationsError && !convData,
    refetchConversations,
    isMessagesLoading: isMessagesPending && Boolean(activeConversationId),
    isMessagesError,
    refetchMessages,
    isNewChatOpen,
    setIsNewChatOpen,
    teammates,
    isUsersLoading,
    startDirectChat: directMutation.mutate,
    isStartingDirect: directMutation.isPending,
    createGroupChat: groupMutation.mutate,
    isCreatingGroup: groupMutation.isPending,
    handleSendMessage,
    isSending: sendMutation.isPending,
    togglePinConversation: pinMutation.mutate,
    toggleMuteConversation: muteMutation.mutate,
    isMutatingConversation:
      pinMutation.isPending ||
      muteMutation.isPending ||
      deleteMutation.isPending,
    conversationToDelete,
    setConversationToDelete,
    handleConfirmDeleteConversation,
    isDeletingConversation: deleteMutation.isPending,
    emitTyping,
    typingInfo,
    onlineSet,
    onlineCount: onlineUserIds.length,
    socketConnected,
  };
};

export default useChats;
