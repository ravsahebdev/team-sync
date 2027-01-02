import {
  Building2,
  Check,
  CheckCheck,
  ClipboardList,
  Inbox,
  RefreshCw,
  Trash2,
  Users,
} from "lucide-react";

const CATEGORY_ICON_MAP = {
  tasks: ClipboardList,
  team: Users,
  departments: Building2,
};

const formatRelativeTime = (dateValue) => {
  if (!dateValue) return "";
  const timestamp = new Date(dateValue).getTime();
  if (Number.isNaN(timestamp)) return "";

  const diffSeconds = Math.max(0, Math.floor((Date.now() - timestamp) / 1000));
  if (diffSeconds < 60) return "Just now";
  const diffMinutes = Math.floor(diffSeconds / 60);
  if (diffMinutes < 60) return `${diffMinutes}m ago`;
  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) return `${diffDays}d ago`;
  return new Date(timestamp).toLocaleDateString();
};

const NotificationPreview = ({
  notificationCategories,
  notifications = [],
  unreadCount = 0,
  unreadOnly = false,
  setUnreadOnly,
  onSelectCategory,
  isLoading = false,
  isFetching = false,
  isError = false,
  onRetry,
  hasReadNotifications = false,
  onMarkAsRead,
  isMarkingRead = false,
  onMarkAllAsRead,
  isMarkingAllRead = false,
  onDelete,
  isDeleting = false,
  onClearRead,
  isClearingRead = false,
}) => {
  return (
    <section className="overflow-hidden rounded-xl border border-(--border-color) bg-(--bg-surface) sm:rounded-2xl">
      {/* Section Header */}
      <div className="flex flex-col justify-between gap-3 border-b border-(--border-color) p-4 sm:flex-row sm:items-center sm:gap-4 sm:p-6">
        <div className="min-w-0">
          <div className="flex items-center gap-2.5">
            <h2 className="text-base font-bold text-(--text-primary) sm:text-lg">
              Recent Activity
            </h2>
            {unreadCount > 0 && (
              <span className="rounded-full bg-(--tertiary)/10 px-2.5 py-0.5 text-xs font-semibold text-(--tertiary) tabular-nums">
                {unreadCount} unread
              </span>
            )}
          </div>

          <p className="mt-1 text-xs text-(--text-secondary) sm:text-sm">
            Live task, team, and department updates for your account.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-pressed={unreadOnly}
            onClick={() => setUnreadOnly((prev) => !prev)}
            className={`cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
              unreadOnly
                ? "border-(--tertiary) bg-(--tertiary)/10 text-(--tertiary)"
                : "border-(--border-color) bg-(--bg-main) text-(--text-secondary) hover:bg-(--bg-hover)"
            }`}
          >
            Unread only
          </button>

          {unreadCount > 0 && (
            <button
              type="button"
              disabled={isMarkingAllRead}
              onClick={() => onMarkAllAsRead()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-(--border-color) bg-(--bg-main) px-3 py-1.5 text-xs font-medium text-(--text-primary) transition hover:bg-(--bg-hover) disabled:cursor-not-allowed disabled:opacity-60"
            >
              <CheckCheck size={14} aria-hidden="true" />
              <span>Mark all read</span>
            </button>
          )}

          {hasReadNotifications && (
            <button
              type="button"
              disabled={isClearingRead}
              onClick={() => onClearRead()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-(--border-color) bg-(--bg-main) px-3 py-1.5 text-xs font-medium text-(--text-secondary) transition hover:bg-(--bg-hover) hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Trash2 size={13} aria-hidden="true" />
              <span>Clear read</span>
            </button>
          )}
        </div>
      </div>

      {/* Categories */}
      <div
        role="tablist"
        aria-label="Notification categories"
        className="flex gap-2 overflow-x-auto border-b border-(--border-color) p-3 sm:p-4 md:flex-wrap"
      >
        {notificationCategories.map((category) => {
          const Icon = category.icon;

          return (
            <button
              type="button"
              role="tab"
              aria-selected={category.active}
              key={category.key}
              onClick={() => onSelectCategory(category.key)}
              className={`flex shrink-0 cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium transition sm:px-4 sm:py-2.5 sm:text-sm ${
                category.active
                  ? "bg-(--tertiary)/10 text-(--tertiary)"
                  : "bg-(--bg-hover) text-(--text-secondary) hover:text-(--text-primary)"
              }`}
            >
              <Icon size={16} className="shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">{category.title}</span>

              <span className="rounded-md bg-(--bg-surface) px-1.5 py-0.5 text-xs tabular-nums">
                {category.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="divide-y divide-(--border-color)/60">
          {[1, 2, 3].map((row) => (
            <div key={row} className="flex items-start gap-3.5 p-4 sm:p-5">
              <div className="size-10 shrink-0 rounded-xl skeleton-shimmer" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-44 skeleton-shimmer" />
                <div className="h-3.5 w-3/4 skeleton-shimmer" />
              </div>
            </div>
          ))}
        </div>
      ) : isError ? (
        <div className="flex flex-col items-center justify-center px-4 py-12 text-center sm:px-6 sm:py-16">
          <p className="text-sm font-semibold text-(--text-primary)">
            Failed to load notifications.
          </p>
          <button
            type="button"
            onClick={() => onRetry()}
            className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-(--border-color) bg-(--bg-main) px-4 py-2 text-xs font-medium text-(--text-primary) transition hover:bg-(--bg-hover)"
          >
            <RefreshCw size={14} aria-hidden="true" />
            <span>Retry</span>
          </button>
        </div>
      ) : notifications.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-4 py-12 text-center sm:px-6 sm:py-16 lg:py-20">
          <div className="flex size-14 items-center justify-center rounded-2xl border border-(--border-color) bg-(--bg-hover) sm:size-16">
            <Inbox className="size-6.5 text-(--text-muted) sm:size-7.5" />
          </div>

          <p className="mt-4 max-w-md text-sm font-semibold leading-6 text-(--text-primary) sm:mt-5 sm:text-base">
            {unreadOnly ? "No unread notifications" : "No notifications yet"}{" "}
            <br /> You&apos;re all caught up! New notifications will appear here.
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-(--border-color)/60">
          {notifications.map((item) => {
            const Icon = CATEGORY_ICON_MAP[item.category] || Inbox;

            return (
              <li
                key={item._id}
                className={`flex items-start justify-between gap-3 p-4 transition-colors sm:items-center sm:gap-4 sm:p-5 ${
                  item.isRead
                    ? "bg-transparent hover:bg-(--row-hover-bg)/50"
                    : "bg-(--tertiary)/[0.04] hover:bg-(--tertiary)/[0.08]"
                }`}
              >
                <div className="flex min-w-0 flex-1 items-start gap-3.5">
                  <div
                    className={`relative flex size-10 shrink-0 items-center justify-center rounded-xl border ${
                      item.isRead
                        ? "border-(--border-color) bg-(--bg-hover) text-(--text-secondary)"
                        : "border-(--tertiary)/30 bg-(--tertiary)/10 text-(--tertiary)"
                    }`}
                  >
                    <Icon size={18} aria-hidden="true" />
                    {!item.isRead && (
                      <span
                        aria-label="Unread"
                        className="absolute -top-1 -right-1 size-2.5 rounded-full bg-(--tertiary)"
                      />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                      <p className="text-sm font-semibold text-(--text-primary)">
                        {item.title}
                      </p>
                      <span className="text-xs text-(--text-muted)">
                        {formatRelativeTime(item.createdAt)}
                      </span>
                    </div>

                    <p className="mt-1 text-xs leading-5 text-(--text-secondary) sm:text-sm">
                      {item.message}
                    </p>

                    {item.actor?.name && (
                      <p className="mt-1 text-[11px] text-(--text-muted)">
                        Triggered by {item.actor.name}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  {!item.isRead && (
                    <button
                      type="button"
                      disabled={isMarkingRead}
                      onClick={() => onMarkAsRead(item._id)}
                      aria-label={`Mark "${item.title}" as read`}
                      title="Mark as read"
                      className="flex size-8 cursor-pointer items-center justify-center rounded-lg border border-(--border-color) bg-(--bg-main) text-(--text-secondary) transition hover:border-(--tertiary)/50 hover:text-(--tertiary) disabled:opacity-50"
                    >
                      <Check size={15} aria-hidden="true" />
                    </button>
                  )}

                  <button
                    type="button"
                    disabled={isDeleting}
                    onClick={() => onDelete(item._id)}
                    aria-label={`Delete "${item.title}" notification`}
                    title="Delete notification"
                    className="flex size-8 cursor-pointer items-center justify-center rounded-lg border border-(--border-color) bg-(--bg-main) text-(--text-muted) transition hover:border-red-500/40 hover:text-red-400 disabled:opacity-50"
                  >
                    <Trash2 size={14} aria-hidden="true" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {/* Footer */}
      <div className="flex items-center justify-center gap-2 border-t border-(--border-color) px-4 py-3.5 text-center text-xs text-(--text-muted) sm:p-4 sm:text-sm">
        <Inbox size={16} className="shrink-0" aria-hidden="true" />
        <span>
          {isFetching && !isLoading
            ? "Refreshing notifications..."
            : notifications.length === 0
              ? "Your notification center is currently empty."
              : `Showing ${notifications.length} notification${notifications.length === 1 ? "" : "s"}.`}
        </span>
      </div>
    </section>
  );
};

export default NotificationPreview;
