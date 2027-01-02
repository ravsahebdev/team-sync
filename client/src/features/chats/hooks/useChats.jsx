import { useEffect, useMemo, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { io } from "socket.io-client";
import { toast } from "react-toastify";

import { getAccessToken } from "../../../config/authTokens";

import {
  createDirectConversationApi,
  createGroupConversationApi,
  getChatUsersApi,
  getConversationsApi,
  getMessagesApi,
  markConversationReadApi,
  sendMessageApi,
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
  const [isNewChatOpen, setIsNewChatOpen] = useState(false);
  const [onlineUserIds, setOnlineUserIds] = useState([]);
  const [socketConnected, setSocketConnected] = useState(false);
  const [typingInfo, setTypingInfo] = useState(null);

  const socketRef = useRef(null);
  const activeConvRef = useRef(null);
  const typingTimerRef = useRef(null);
  activeConvRef.current = selectedConversationId;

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
    queryKey: ["chat-messages", selectedConversationId],
    queryFn: () => getMessagesApi(selectedConversationId),
    enabled: Boolean(selectedConversationId),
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

    if (!selectedConversationId) return undefined;

    if (socket) {
      socket.emit("conversation:join", selectedConversationId);
      socket.emit("conversation:read", selectedConversationId);
    } else {
      markConversationReadApi(selectedConversationId).catch(() => {});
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
        socket.emit("conversation:leave", selectedConversationId);
      }
    };
  }, [selectedConversationId, queryClient]);

  const directMutation = useMutation({
    mutationKey: ["create-direct-chat"],
    mutationFn: createDirectConversationApi,
    onSuccess: (conversation) => {
      queryClient.invalidateQueries({ queryKey: ["chat-conversations"] });
      setSelectedConversationId(conversation._id);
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
      setSelectedConversationId(conversation._id);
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

  const emitTyping = () => {
    const socket = socketRef.current;
    if (!socket || !selectedConversationId) return;

    socket.emit("typing:start", { conversationId: selectedConversationId });
    clearTimeout(typingTimerRef.current);
    typingTimerRef.current = setTimeout(() => {
      socket.emit("typing:stop", { conversationId: selectedConversationId });
    }, 1500);
  };

  const handleSendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed || !selectedConversationId || sendMutation.isPending) return;

    if (socketRef.current) {
      socketRef.current.emit("typing:stop", {
        conversationId: selectedConversationId,
      });
    }

    sendMutation.mutate({
      conversationId: selectedConversationId,
      text: trimmed,
    });
  };

  const conversations = useMemo(
    () => convData?.conversations ?? [],
    [convData?.conversations],
  );
  const counts = convData?.counts ?? DEFAULT_COUNTS;

  const selectedConversation = useMemo(
    () =>
      conversations.find((c) => c._id === selectedConversationId) ?? null,
    [conversations, selectedConversationId],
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
    selectedConversationId,
    setSelectedConversationId,
    selectedConversation,
    messages,
    isConversationsLoading: isConversationsPending && !convData,
    isConversationsError: isConversationsError && !convData,
    refetchConversations,
    isMessagesLoading: isMessagesPending && Boolean(selectedConversationId),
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
    emitTyping,
    typingInfo,
    onlineSet,
    onlineCount: onlineUserIds.length,
    socketConnected,
  };
};

export default useChats;
