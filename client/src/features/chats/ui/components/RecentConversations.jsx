import { BellOff, MessageCircle, Pin, Plus, Users } from "lucide-react";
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

const FILTER_TABS = [
  { key: "all", label: "All", showCount: false },
  { key: "direct", label: "Direct", showCount: true },
  { key: "group", label: "Groups", showCount: true },
];

const RecentConversations = ({
  conversations = [],
  counts = { all: 0, direct: 0, group: 0 },
  activeType = "all",
  onSelectType,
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
    <div className="flex h-full flex-col">
      {/* Search Bar */}
      <div className="mb-3">
        <SearchInput
          Inputplaceholder="Search or start a new chat..."
          ariaLabel="Search or start a new chat"
          searchValue={search}
          onChangeHandler={setSearch}
          variant="full"
        />
      </div>

      {/* Category Filter Pills + Create New Chat Button */}
      <div className="mb-4 flex items-center gap-1.5 sm:gap-2">
        <div
          role="tablist"
          aria-label="Filter conversations"
          className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5 sm:gap-2"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeType === tab.key;
            const count = counts[tab.key] ?? 0;

            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectType(tab.key)}
                className={`inline-flex h-8.5 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition whitespace-nowrap ${
                  isActive
                    ? "border-(--tertiary) bg-(--tertiary)/15 text-(--tertiary)"
                    : "border-(--border-color) bg-(--bg-main) text-(--text-secondary) hover:border-(--tertiary)/40 hover:text-(--text-primary)"
                }`}
              >
                <span>{tab.label}</span>
                {tab.showCount && (
                  <span
                    className={`inline-flex min-w-4.5 items-center justify-center rounded-full px-1 py-0.5 text-[10px] font-bold leading-none tabular-nums ${
                      isActive
                        ? "bg-(--tertiary)/20 text-(--tertiary)"
                        : "bg-(--bg-surface) text-(--text-muted)"
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onOpenNewChat}
          title="Create New Chat"
          aria-label="Create New Chat"
          className="flex size-8.5 shrink-0 cursor-pointer items-center justify-center rounded-full border border-(--border-color) bg-(--bg-main) text-(--text-secondary) transition hover:border-(--tertiary)/60 hover:bg-(--tertiary)/10 hover:text-(--tertiary)"
        >
          <Plus size={16} aria-hidden="true" />
        </button>
      </div>

      {/* Conversations List */}
      {isLoading ? (
        <div className="space-y-2.5">
          {[1, 2, 3].map((row) => (
            <div key={row} className="h-14 w-full rounded-xl skeleton-shimmer" />
          ))}
        </div>
      ) : conversations.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-(--border-color) px-3.5 py-8 text-center">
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
        <ul className="min-h-0 flex-1 space-y-2 overflow-y-auto pr-1">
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
                      ? "border-(--tertiary)/55 bg-(--tertiary)/10"
                      : "border-transparent bg-(--bg-main)/70 hover:border-(--border-color) hover:bg-(--row-hover-bg)"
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
                      <div className="flex min-w-0 items-center gap-1.5">
                        <p className="truncate text-sm font-semibold text-(--text-primary)">
                          {title}
                        </p>
                        {conv.isPinned && (
                          <Pin
                            size={12}
                            aria-label="Pinned"
                            className="shrink-0 text-(--tertiary)"
                          />
                        )}
                        {conv.isMuted && (
                          <BellOff
                            size={12}
                            aria-label="Muted"
                            className="shrink-0 text-(--text-muted)"
                          />
                        )}
                      </div>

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
                        <span
                          className={`flex min-w-5 h-5 shrink-0 items-center justify-center rounded-full px-1.5 text-[10px] font-bold tabular-nums ${
                            conv.isMuted
                              ? "bg-(--bg-hover) text-(--text-secondary)"
                              : "bg-(--tertiary) text-black"
                          }`}
                        >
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
