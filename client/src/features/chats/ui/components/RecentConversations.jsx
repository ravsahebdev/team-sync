import { MessageCircle, Plus, Users } from "lucide-react";
import { getInitials } from "../../../../shared/utils/getInitials";
import SearchInput from "../../../../shared/ui/components/SearchInput";

const getConversationTitle = (conv, currentUserId) => {
  if (conv.type === "group") return conv.name || "Untitled Group";
  const other = (conv.participants || []).find(
    (p) => String(p._id) !== String(currentUserId),
  );
  return other?.name || "Direct Message";
};

const getOtherParticipant = (conv, currentUserId) =>
  (conv.participants || []).find(
    (p) => String(p._id) !== String(currentUserId),
  ) || null;

const formatShortTime = (value) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

const RecentConversations = ({
  conversations = [],
  currentUserId,
  selectedConversationId,
  onSelectConversation,
  search = "",
  setSearch,
  isLoading = false,
  onlineSet,
  onOpenNewChat,
}) => {
  return (
    <div className="flex flex-col">
      <div className="mb-3 flex items-center justify-between gap-2">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-(--text-muted)">
          Recent Conversations
        </p>

        <button
          type="button"
          onClick={onOpenNewChat}
          className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-(--tertiary)/10 px-2.5 py-1 text-xs font-semibold text-(--tertiary) transition hover:bg-(--tertiary)/20"
        >
          <Plus size={13} aria-hidden="true" />
          <span>New</span>
        </button>
      </div>

      <div className="mb-3">
        <SearchInput
          Inputplaceholder="Search conversations..."
          ariaLabel="Search conversations"
          searchValue={search}
          onChangeHandler={setSearch}
          variant="full"
        />
      </div>

      {isLoading ? (
        <div className="space-y-2.5">
          {[1, 2, 3].map((row) => (
            <div key={row} className="h-14 w-full rounded-xl skeleton-shimmer" />
          ))}
        </div>
      ) : conversations.length === 0 ? (
        <div className="flex flex-col items-center rounded-xl border border-dashed border-(--border-color) px-3.5 py-6 text-center">
          <div className="mb-2 flex size-10 sm:size-12 items-center justify-center rounded-full bg-(--bg-hover)">
            <MessageCircle className="size-5 text-(--text-muted)" />
          </div>

          <p className="text-sm font-medium text-(--text-secondary)">
            No conversations yet
          </p>

          <p className="mt-1 max-w-xs text-xs leading-5 text-(--text-muted)">
            Start a direct message or group chat with your teammates.
          </p>
        </div>
      ) : (
        <ul className="max-h-115 space-y-1.5 overflow-y-auto pr-1">
          {conversations.map((conv) => {
            const title = getConversationTitle(conv, currentUserId);
            const other =
              conv.type === "direct"
                ? getOtherParticipant(conv, currentUserId)
                : null;
            const isOnline = other ? onlineSet.has(String(other._id)) : false;
            const isSelected = conv._id === selectedConversationId;

            return (
              <li key={conv._id}>
                <button
                  type="button"
                  onClick={() => onSelectConversation(conv._id)}
                  className={`flex w-full cursor-pointer items-center gap-3 rounded-xl border p-3 text-left transition ${
                    isSelected
                      ? "border-(--tertiary)/40 bg-(--tertiary)/10"
                      : "border-transparent bg-(--bg-main) hover:border-(--border-color) hover:bg-(--row-hover-bg)"
                  }`}
                >
                  <div className="relative flex size-10 shrink-0 items-center justify-center rounded-full bg-(--bg-hover) text-xs font-bold text-(--text-primary)">
                    {conv.type === "group" ? (
                      <Users size={17} className="text-(--tertiary)" aria-hidden="true" />
                    ) : (
                      <span>{getInitials(title)}</span>
                    )}
                    {isOnline && (
                      <span
                        aria-label="Online"
                        className="absolute bottom-0 right-0 size-2.5 rounded-full border-2 border-(--bg-main) bg-emerald-500"
                      />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-semibold text-(--text-primary)">
                        {title}
                      </p>
                      <span className="shrink-0 text-[11px] text-(--text-muted) tabular-nums">
                        {formatShortTime(
                          conv.lastMessage?.createdAt || conv.updatedAt,
                        )}
                      </span>
                    </div>

                    <div className="mt-0.5 flex items-center justify-between gap-2">
                      <p className="truncate text-xs text-(--text-muted)">
                        {conv.lastMessage?.text || "No messages yet"}
                      </p>

                      {conv.unreadCount > 0 && !isSelected && (
                        <span className="flex min-w-5 h-5 shrink-0 items-center justify-center rounded-full bg-(--tertiary) px-1.5 text-[10px] font-bold text-black tabular-nums">
                          {conv.unreadCount}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default RecentConversations;
