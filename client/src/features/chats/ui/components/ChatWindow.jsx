import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Bell,
  BellOff,
  Check,
  CheckCheck,
  Loader2,
  MessagesSquare,
  Pin,
  PinOff,
  Plus,
  Send,
  Smile,
  Trash2,
  Users,
} from "lucide-react";
import ActionDropdown from "../../../../shared/ui/components/dropdown/ActionDropdown";
import { getInitials } from "../../../../shared/utils/getInitials";

const QUICK_EMOJIS = [
  "😀",
  "😂",
  "😍",
  "🤔",
  "👍",
  "👏",
  "🙌",
  "🔥",
  "🎉",
  "🚀",
  "💯",
  "✅",
  "❤️",
  "🙏",
  "😎",
  "🤝",
  "⚡",
  "💡",
  "🎯",
  "✨",
];

const formatMsgTime = (value) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

const ChatWindow = ({
  conversation,
  currentUserId,
  messages = [],
  isLoading = false,
  onlineSet,
  typingInfo,
  onSendMessage,
  isSending = false,
  onTyping,
  onBack,
  onOpenNewChat,
  onTogglePin,
  onToggleMute,
  onRequestDelete,
  isMutatingConversation = false,
}) => {
  const [draft, setDraft] = useState("");
  const [isEmojiOpen, setIsEmojiOpen] = useState(false);
  const [isWideScreen, setIsWideScreen] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(min-width: 640px)").matches
      : true,
  );
  const bottomRef = useRef(null);
  const textareaRef = useRef(null);
  const emojiPickerRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const mediaQuery = window.matchMedia("(min-width: 640px)");
    const handleChange = (event) => setIsWideScreen(event.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, typingInfo?.name]);

  // Keep textarea height synced cleanly on browsers without field-sizing support
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    if (typeof CSS !== "undefined" && CSS.supports?.("field-sizing", "content")) {
      return;
    }
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 128)}px`;
  }, [draft]);

  // Close emoji popover on outside click or Escape
  useEffect(() => {
    if (!isEmojiOpen) return undefined;

    const handleOutsideClick = (event) => {
      if (
        emojiPickerRef.current &&
        !emojiPickerRef.current.contains(event.target)
      ) {
        setIsEmojiOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsEmojiOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isEmojiOpen]);

  if (!conversation) {
    return (
      <section className="flex h-full min-h-115 min-w-0 flex-1 flex-col items-center justify-center px-5 py-12 text-center">
        <div className="mb-4 flex size-16 items-center justify-center rounded-2xl border border-(--tertiary)/20 bg-(--tertiary)/10 text-(--tertiary)">
          <MessagesSquare size={28} aria-hidden="true" />
        </div>
        <h2 className="text-base font-bold text-(--text-primary) sm:text-lg">
          Select a conversation
        </h2>
        <p className="mt-1.5 max-w-sm text-xs leading-5 text-(--text-muted) sm:text-sm">
          Choose an existing chat on the left or start a new direct message or
          team group conversation.
        </p>
        <button
          type="button"
          onClick={onOpenNewChat}
          className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-(--primary-button-bg) px-4 py-2.5 text-xs font-semibold text-(--primary-button-text) transition hover:opacity-90"
        >
          <Plus size={15} aria-hidden="true" />
          <span>Start New Conversation</span>
        </button>
      </section>
    );
  }

  const isGroup = conversation.type === "group";
  const other = !isGroup
    ? (conversation.participants || []).find(
        (p) => String(p._id) !== String(currentUserId),
      )
    : null;
  const headerTitle = isGroup
    ? conversation.name
    : other?.name || "Direct Message";
  const isOtherOnline = other ? onlineSet.has(String(other._id)) : false;

  const chatMenuActions = [
    {
      label: conversation.isMuted ? "Unmute" : "Mute",
      icon: conversation.isMuted ? Bell : BellOff,
      onClick: () => onToggleMute?.(conversation._id),
      disabled: isMutatingConversation,
    },
    {
      label: conversation.isPinned ? "Unpin" : "Pin",
      icon: conversation.isPinned ? PinOff : Pin,
      onClick: () => onTogglePin?.(conversation._id),
      disabled: isMutatingConversation,
    },
    {
      label: "Delete",
      icon: Trash2,
      danger: true,
      divider: true,
      onClick: () => onRequestDelete?.(conversation),
      disabled: isMutatingConversation,
    },
  ];

  const handleInsertEmoji = (emoji) => {
    setDraft((prev) => `${prev}${emoji}`);
    setIsEmojiOpen(false);
    textareaRef.current?.focus();
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!draft.trim() || isSending) return;
    onSendMessage(draft);
    setDraft("");
    setIsEmojiOpen(false);
    if (textareaRef.current) {
      textareaRef.current.style.height = "";
    }
  };

  return (
    <section className="flex h-full min-h-120 min-[900px]:min-h-0 min-w-0 flex-1 flex-col">
      {/* Chat Header */}
      <div className="flex items-center justify-between gap-3 border-b border-(--border-color) px-4 py-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to conversations"
            className="flex size-8 cursor-pointer items-center justify-center rounded-lg border border-(--border-color) bg-(--bg-main) text-(--text-secondary) min-[900px]:hidden"
          >
            <ArrowLeft size={16} aria-hidden="true" />
          </button>

          <div className="relative flex size-10 shrink-0 items-center justify-center rounded-full bg-(--tertiary)/15 text-xs font-bold text-(--tertiary)">
            {isGroup ? (
              <Users size={18} aria-hidden="true" />
            ) : (
              <span>{getInitials(headerTitle)}</span>
            )}
            {isOtherOnline && (
              <span className="absolute bottom-0 right-0 size-2.5 rounded-full border-2 border-(--bg-surface) bg-emerald-500" />
            )}
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h2 className="truncate text-sm font-semibold text-(--text-primary) sm:text-base">
                {headerTitle}
              </h2>
              {conversation.isPinned && (
                <Pin
                  size={13}
                  title="Pinned chat"
                  aria-label="Pinned chat"
                  className="shrink-0 text-(--tertiary)"
                />
              )}
              {conversation.isMuted && (
                <BellOff
                  size={13}
                  title="Notifications muted"
                  aria-label="Notifications muted"
                  className="shrink-0 text-(--text-muted)"
                />
              )}
            </div>
            <p className="truncate text-xs text-(--text-muted)">
              {isGroup
                ? `${conversation.participants?.length || 0} members`
                : isOtherOnline
                  ? "Online"
                  : other?.department || "Offline"}
            </p>
          </div>
        </div>

        {/* 3-Dots Conversation Menu (Mute, Pin, Delete) */}
        <div className="shrink-0">
          <ActionDropdown
            title="Conversation options"
            actions={chatMenuActions}
          />
        </div>
      </div>

      {/* Messages Feed */}
      <div className="min-h-0 min-w-0 flex-1 space-y-3 overflow-y-auto overflow-x-hidden px-4 py-4 sm:px-5">
        {isLoading ? (
          <div
            role="status"
            aria-live="polite"
            className="flex h-full min-h-72 flex-col items-center justify-center px-4 py-8 text-center"
          >
            <div className="relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute size-28 rounded-full bg-gradient-to-tr from-sky-500/20 via-indigo-500/20 to-purple-500/25 blur-2xl"
              />
              <img
                src="/assets/images/chat-logo/chat_logo.png"
                alt=""
                aria-hidden="true"
                className="relative z-10 h-auto w-36 select-none pointer-events-none object-contain sm:w-44"
              />
            </div>

            <h3 className="mt-2 text-base font-semibold tracking-tight text-(--text-primary) sm:text-lg">
              Loading conversation...
            </h3>

            <p className="mt-1 max-w-xs text-xs text-(--text-muted) sm:text-sm">
              {isGroup
                ? `Fetching messages in ${headerTitle}`
                : `Fetching your messages with ${headerTitle}`}
            </p>

            <div
              aria-hidden="true"
              className="mt-4 flex h-8 items-center justify-center gap-2"
            >
              <span className="chat-wave-dot h-3.5 w-1.5 rounded-full bg-gradient-to-b from-fuchsia-400 to-purple-500" />
              <span className="chat-wave-dot h-3.5 w-1.5 rounded-full bg-gradient-to-b from-purple-400 to-indigo-500" />
              <span className="chat-wave-dot h-3.5 w-1.5 rounded-full bg-gradient-to-b from-indigo-400 to-sky-400" />
            </div>
          </div>
        ) : messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center py-10 text-center text-xs text-(--text-muted)">
            No messages yet. Say hello to start the conversation!
          </div>
        ) : (
          messages.map((msg) => {
            const senderId = String(msg.sender?._id || msg.sender);
            const isMine = senderId === String(currentUserId);
            const otherReaderCount = (msg.readBy || [])
              .map((id) => String(id?._id || id))
              .filter((id) => id !== String(currentUserId)).length;
            const isSeen = otherReaderCount > 0;
            const receiptTitle = isSeen
              ? isGroup
                ? `Seen by ${otherReaderCount}`
                : "Seen"
              : "Sent";

            return (
              <div
                key={msg._id}
                className={`flex min-w-0 flex-col ${isMine ? "items-end" : "items-start"}`}
              >
                {!isMine && isGroup && msg.sender?.name && (
                  <span className="mb-1 px-1 text-[11px] font-medium text-(--text-muted)">
                    {msg.sender.name}
                  </span>
                )}

                <div
                  className={`min-w-0 max-w-[82%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed sm:max-w-[70%] ${
                    isMine
                      ? "rounded-br-sm bg-(--primary-button-bg) text-(--primary-button-text)"
                      : "rounded-bl-sm border border-(--border-color) bg-(--bg-main) text-(--text-primary)"
                  }`}
                >
                  <p className="whitespace-pre-wrap break-words [overflow-wrap:anywhere]">
                    {msg.text}
                  </p>
                  <div
                    className={`mt-1 flex items-center justify-end gap-1 text-[10px] tabular-nums ${
                      isMine ? "text-white/75" : "text-(--text-muted)"
                    }`}
                  >
                    <span>{formatMsgTime(msg.createdAt)}</span>
                    {isMine && (
                      <span
                        title={receiptTitle}
                        aria-label={receiptTitle}
                        className="inline-flex items-center"
                      >
                        {isSeen ? (
                          <CheckCheck
                            size={15}
                            strokeWidth={2.4}
                            aria-hidden="true"
                            className="text-sky-300"
                          />
                        ) : (
                          <Check
                            size={14}
                            strokeWidth={2.2}
                            aria-hidden="true"
                            className="text-white/70"
                          />
                        )}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}

        {typingInfo?.name && (
          <p className="text-xs italic text-(--tertiary)">
            {typingInfo.name} is typing...
          </p>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Composer */}
      <form
        onSubmit={handleSubmit}
        className="flex items-end gap-2.5 border-t border-(--border-color) p-3.5 sm:px-5"
      >
        <div className="relative flex min-w-0 flex-1 items-end gap-2 rounded-xl border border-(--border-color) bg-(--bg-main) px-3 py-1.5 transition-colors focus-within:border-(--tertiary)">
          {/* Emoji Picker Trigger */}
          <div ref={emojiPickerRef} className="relative shrink-0">
            <button
              type="button"
              onClick={() => setIsEmojiOpen((prev) => !prev)}
              aria-label="Insert emoji"
              aria-expanded={isEmojiOpen}
              title="Insert emoji"
              className="flex size-8 cursor-pointer items-center justify-center rounded-lg text-(--text-muted) transition hover:bg-(--bg-hover) hover:text-(--text-primary)"
            >
              <Smile size={19} aria-hidden="true" />
            </button>

            {isEmojiOpen && (
              <div
                role="dialog"
                aria-label="Choose an emoji"
                className="absolute bottom-full left-0 z-40 mb-2 grid w-56 grid-cols-5 gap-1 rounded-xl border border-(--border-color) bg-(--bg-surface) p-2 shadow-xl"
              >
                {QUICK_EMOJIS.map((emoji) => (
                  <button
                    key={emoji}
                    type="button"
                    onClick={() => handleInsertEmoji(emoji)}
                    className="flex size-9 cursor-pointer items-center justify-center rounded-lg text-lg transition hover:bg-(--bg-hover)"
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            )}
          </div>

          <label htmlFor="chat-message-input" className="sr-only">
            Type a message
          </label>
          <textarea
            ref={textareaRef}
            id="chat-message-input"
            rows={1}
            value={draft}
            maxLength={2000}
            onChange={(e) => {
              setDraft(e.target.value);
              onTyping();
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                if (e.nativeEvent.isComposing || e.nativeEvent.keyCode === 229) {
                  return;
                }
                e.currentTarget.form?.requestSubmit();
              }
            }}
            placeholder={
              isWideScreen
                ? "Type your message... (Shift+Enter for new line)"
                : "Type your message..."
            }
            style={{ fieldSizing: "content" }}
            className="h-auto min-h-8 max-h-32 w-full min-w-0 flex-1 resize-none overflow-y-auto break-words bg-transparent py-1 text-sm leading-6 text-(--text-primary) placeholder:text-(--text-muted)/70 outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={!draft.trim() || isSending}
          aria-label="Send message"
          title="Send message"
          className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-(--primary-button-bg) text-(--primary-button-text) transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSending ? (
            <Loader2 size={18} className="animate-spin" aria-hidden="true" />
          ) : (
            <Send size={18} aria-hidden="true" />
          )}
        </button>
      </form>
    </section>
  );
};

export default ChatWindow;
