import { Inbox } from "lucide-react";

const NotificationPreview = ({ notificationCategories }) => {
  return (
    <section className="overflow-hidden rounded-2xl border border-(--border-color) bg-(--bg-surface)">
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-(--border-color) p-5 sm:p-6">
        <div>
          <h2 className="text-lg font-bold text-(--text-primary)">
            Recent Activity
          </h2>

          <p className="mt-1 text-sm text-(--text-secondary)">
            A preview of your workspace notifications.
          </p>
        </div>

        <span className="rounded-full bg-(--tertiary)/10 px-3 py-1.5 text-xs font-semibold text-(--tertiary)">
          UI Preview
        </span>
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto border-b border-(--border-color) p-4">
        {notificationCategories.map((category) => {
          const Icon = category.icon;

          return (
            <div
              key={category.title}
              className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium ${
                category.active
                  ? "bg-(--tertiary)/10 text-(--tertiary)"
                  : "bg-(--bg-hover) text-(--text-secondary)"
              }`}
            >
              <Icon size={17} />
              <span>{category.title}</span>

              <span className="rounded-md bg-(--bg-surface) px-1.5 py-0.5 text-xs">
                {category.count}
              </span>
            </div>
          );
        })}
      </div>

      {/* Empty Notification State */}
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="flex size-16 items-center justify-center rounded-2xl border border-(--border-color) bg-(--bg-hover)">
          <Inbox size={30} className="text-(--text-muted)" />
        </div>

        <p className="mt-5 text-base font-semibold text-(--text-primary)">
          No notifications yet <br /> You're all caught up! New notifications
          will appear here.
        </p>
      </div>

      {/* Preview Footer */}
      <div className="flex items-center justify-center gap-2 border-t border-(--border-color) p-4 text-sm text-(--text-muted)">
        <Inbox size={17} />
        <span>Your notification center is currently empty.</span>
      </div>
    </section>
  );
};

export default NotificationPreview;
