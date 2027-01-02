import { useRef, useState } from "react";
import { Loader2, MessageSquarePlus, Users, X } from "lucide-react";
import { toast } from "react-toastify";

import useModalFocus from "../../../../shared/hooks/useModalFocus";
import { getInitials } from "../../../../shared/utils/getInitials";

const NewConversationModal = ({
  teammates = [],
  isLoadingUsers = false,
  onlineSet,
  onStartDirect,
  isStartingDirect = false,
  onCreateGroup,
  isCreatingGroup = false,
  onClose,
}) => {
  const dialogRef = useRef(null);
  const searchInputRef = useRef(null);

  const [mode, setMode] = useState("direct");
  const [search, setSearch] = useState("");
  const [groupName, setGroupName] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);

  const isBusy = isStartingDirect || isCreatingGroup;

  useModalFocus({
    containerRef: dialogRef,
    initialFocusRef: searchInputRef,
    onClose,
    disableEscape: isBusy,
  });

  const filteredTeammates = teammates.filter((user) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      user.name?.toLowerCase().includes(q) ||
      user.email?.toLowerCase().includes(q) ||
      user.department?.toLowerCase().includes(q)
    );
  });

  const toggleMember = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleGroupSubmit = (event) => {
    event.preventDefault();
    if (!groupName.trim()) {
      toast.error("Please enter a group name.");
      return;
    }
    if (selectedIds.length === 0) {
      toast.error("Select at least one teammate.");
      return;
    }
    onCreateGroup({ name: groupName.trim(), participantIds: selectedIds });
  };

  return (
    <div
      className="fixed inset-0 z-110 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={() => {
        if (!isBusy) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="new-chat-title"
        tabIndex={-1}
        className="w-full max-w-md rounded-2xl border border-(--border-color) bg-(--bg-surface) p-5 sm:p-6 shadow-2xl outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between gap-3 border-b border-(--border-color) pb-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex size-9 items-center justify-center rounded-xl bg-(--tertiary)/10 text-(--tertiary)">
              <MessageSquarePlus size={18} aria-hidden="true" />
            </div>
            <h2
              id="new-chat-title"
              className="text-base font-semibold text-(--text-primary)"
            >
              New Conversation
            </h2>
          </div>

          <button
            type="button"
            disabled={isBusy}
            onClick={onClose}
            aria-label="Close new conversation modal"
            className="cursor-pointer rounded-lg p-1.5 text-(--text-muted) transition hover:bg-(--bg-hover) hover:text-(--text-primary)"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {/* Mode Switch */}
        <div className="mb-4 grid grid-cols-2 gap-1.5 rounded-xl border border-(--border-color) bg-(--bg-main) p-1">
          <button
            type="button"
            onClick={() => setMode("direct")}
            className={`cursor-pointer rounded-lg py-2 text-xs font-semibold transition ${
              mode === "direct"
                ? "bg-(--tertiary)/15 text-(--tertiary)"
                : "text-(--text-muted) hover:text-(--text-primary)"
            }`}
          >
            Direct Message
          </button>
          <button
            type="button"
            onClick={() => setMode("group")}
            className={`cursor-pointer rounded-lg py-2 text-xs font-semibold transition ${
              mode === "group"
                ? "bg-(--tertiary)/15 text-(--tertiary)"
                : "text-(--text-muted) hover:text-(--text-primary)"
            }`}
          >
            Group Chat
          </button>
        </div>

        {mode === "group" && (
          <div className="mb-3">
            <label
              htmlFor="chat-group-name"
              className="mb-1 block text-xs font-medium text-(--text-secondary)"
            >
              Group Name *
            </label>
            <input
              id="chat-group-name"
              type="text"
              maxLength={100}
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
              placeholder="e.g. Engineering Sprint"
              className="min-h-10 w-full rounded-xl border border-(--border-color) bg-(--bg-main) px-3.5 text-sm text-(--text-primary) placeholder:text-(--text-muted)/70 outline-none focus:border-(--tertiary)"
            />
          </div>
        )}

        <input
          ref={searchInputRef}
          type="search"
          aria-label="Search teammates"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search teammates..."
          className="mb-3 min-h-10 w-full rounded-xl border border-(--border-color) bg-(--bg-main) px-3.5 text-sm text-(--text-primary) placeholder:text-(--text-muted)/70 outline-none focus:border-(--tertiary)"
        />

        <div className="max-h-64 space-y-1.5 overflow-y-auto pr-1">
          {isLoadingUsers ? (
            <div className="space-y-2 py-2">
              {[1, 2, 3].map((row) => (
                <div key={row} className="h-12 w-full rounded-xl skeleton-shimmer" />
              ))}
            </div>
          ) : filteredTeammates.length === 0 ? (
            <p className="py-8 text-center text-xs text-(--text-muted)">
              No teammates found. Create another employee account to chat!
            </p>
          ) : (
            filteredTeammates.map((user) => {
              const isSelected = selectedIds.includes(user._id);
              const isOnline = onlineSet.has(String(user._id));

              return (
                <button
                  type="button"
                  key={user._id}
                  disabled={isBusy}
                  onClick={() =>
                    mode === "direct"
                      ? onStartDirect(user._id)
                      : toggleMember(user._id)
                  }
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border p-2.5 text-left transition ${
                    mode === "group" && isSelected
                      ? "border-(--tertiary) bg-(--tertiary)/10"
                      : "border-(--border-color) bg-(--bg-main) hover:border-(--tertiary)/40"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div className="relative flex size-9 shrink-0 items-center justify-center rounded-full bg-(--bg-hover) text-xs font-bold text-(--text-primary)">
                      {getInitials(user.name)}
                      {isOnline && (
                        <span className="absolute bottom-0 right-0 size-2.5 rounded-full border-2 border-(--bg-main) bg-emerald-500" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-(--text-primary)">
                        {user.name}
                      </p>
                      <p className="truncate text-xs text-(--text-muted)">
                        {user.department || user.email}
                      </p>
                    </div>
                  </div>

                  {mode === "group" ? (
                    <span
                      className={`size-4 rounded border ${
                        isSelected
                          ? "border-(--tertiary) bg-(--tertiary)"
                          : "border-(--border-color)"
                      }`}
                    />
                  ) : (
                    <span className="text-xs font-semibold text-(--tertiary)">
                      Chat
                    </span>
                  )}
                </button>
              );
            })
          )}
        </div>

        {mode === "group" && (
          <form onSubmit={handleGroupSubmit} className="mt-4 flex justify-end gap-2">
            <button
              type="button"
              disabled={isBusy}
              onClick={onClose}
              className="cursor-pointer rounded-xl border border-(--border-color) px-4 py-2 text-xs font-medium text-(--text-secondary) hover:bg-(--bg-hover)"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isBusy}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-(--primary-button-bg) px-4 py-2 text-xs font-semibold text-(--primary-button-text) transition hover:opacity-90 disabled:opacity-60"
            >
              {isCreatingGroup ? (
                <Loader2 size={14} className="animate-spin" aria-hidden="true" />
              ) : (
                <Users size={14} aria-hidden="true" />
              )}
              <span>Create Group ({selectedIds.length})</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default NewConversationModal;
