import { Inbox } from "lucide-react";

const NotificationPreview = ({ notificationCategories }) => {
  return (
    <section className="overflow-hidden rounded-xl border border-(--border-color) bg-(--bg-surface) sm:rounded-2xl">
      {/* Section Header */}
      <div className="flex flex-col justify-between gap-3 border-b border-(--border-color) p-4 sm:flex-row sm:items-center sm:gap-4 sm:p-6">
        <div className="min-w-0">
          <h2 className="text-base font-bold text-(--text-primary) sm:text-lg">
            Recent Activity
          </h2>

          <p className="mt-1 text-xs text-(--text-secondary) sm:text-sm">
            A preview of your workspace notifications.
          </p>
        </div>

        <span className="w-fit shrink-0 whitespace-nowrap rounded-full bg-(--tertiary)/10 px-3 py-1 text-xs font-semibold text-(--tertiary) sm:py-1.5">
          UI Preview
        </span>
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto border-b border-(--border-color) p-3 sm:p-4 md:flex-wrap">
        {notificationCategories.map((category) => {
          const Icon = category.icon;

          return (
            <div
              key={category.title}
              className={`flex shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium sm:px-4 sm:py-2.5 sm:text-sm ${
                category.active
                  ? "bg-(--tertiary)/10 text-(--tertiary)"
                  : "bg-(--bg-hover) text-(--text-secondary)"
              }`}
            >
              <Icon size={16} className="shrink-0" />
              <span className="whitespace-nowrap">{category.title}</span>

              <span className="rounded-md bg-(--bg-surface) px-1.5 py-0.5 text-xs tabular-nums">
                {category.count}
              </span>
            </div>
          );
        })}
      </div>

      {/* Empty Notification State */}
      <div className="flex flex-col items-center justify-center px-4 py-12 text-center sm:px-6 sm:py-16 lg:py-20">
        <div className="flex size-14 items-center justify-center rounded-2xl border border-(--border-color) bg-(--bg-hover) sm:size-16">
          <Inbox className="size-6.5 text-(--text-muted) sm:size-7.5" />
        </div>

        <p className="mt-4 max-w-md text-sm font-semibold leading-6 text-(--text-primary) sm:mt-5 sm:text-base">
          No notifications yet <br /> You're all caught up! New notifications
          will appear here.
        </p>
      </div>

      {/* Preview Footer */}
      <div className="flex items-center justify-center gap-2 border-t border-(--border-color) px-4 py-3.5 text-center text-xs text-(--text-muted) sm:p-4 sm:text-sm">
        <Inbox size={16} className="shrink-0" />
        <span>Your notification center is currently empty.</span>
      </div>
    </section>
  );
};

export default NotificationPreview;
