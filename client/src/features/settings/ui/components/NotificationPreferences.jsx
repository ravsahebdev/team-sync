import { Bell } from "lucide-react";
import React from "react";

const NotificationPreferences = () => {
  const preferences = [
    {
      title: "Task Assignments",
      description: "Get notified when a task is assigned to you.",
    },
    {
      title: "Task Updates",
      description: "Receive updates when your tasks change status.",
    },
    {
      title: "Department Updates",
      description: "Stay informed about department activities.",
    },
    {
      title: "Team Activity",
      description: "Get notified about important team activities.",
    },
    {
      title: "Email Notifications",
      description: "Receive important updates through email.",
    },
  ];

  return (
    <section
      id="notifications"
      className="space-y-5 rounded-2xl border border-(--border-color) bg-(--bg-surface) p-5 sm:p-6"
    >
      <div className="flex items-center gap-3 border-b border-(--border-color) pb-5">
        <div className="flex size-11 items-center justify-center rounded-xl bg-(--tertiary)/10 text-(--tertiary)">
          <Bell size={21} />
        </div>

        <div>
          <h2 className="font-semibold text-(--text-primary)">
            Notification Preferences
          </h2>
          <p className="text-xs text-(--text-muted)">
            Choose which notifications you want to receive.
          </p>
        </div>
      </div>

      <div className="space-y-5">
        {preferences.map((item) => (
          <label
            key={item.title}
            className="flex items-center justify-between gap-4"
          >
            <div>
              <p className="text-sm font-medium text-(--text-primary)">
                {item.title}
              </p>
              <p className="mt-1 text-xs text-(--text-muted)">
                {item.description}
              </p>
            </div>

            <span className="relative inline-flex shrink-0 cursor-not-allowed items-center">
              <input type="checkbox" disabled className="peer sr-only" />

              <span className="h-6 w-11 rounded-full border border-(--border-color) bg-(--bg-hover) transition peer-checked:border-(--tertiary) peer-checked:bg-(--tertiary)/30 peer-focus-visible:ring-2 peer-focus-visible:ring-(--tertiary)/40 peer-disabled:opacity-60" />

              <span className="absolute left-1 size-4 rounded-full bg-(--text-muted) transition-transform peer-checked:translate-x-5 peer-checked:bg-(--tertiary)" />
            </span>
          </label>
        ))}
      </div>

      <p className="border-t border-(--border-color) pt-4 text-xs text-(--text-muted)">
        Notification preferences will be available after backend integration.
      </p>
    </section>
  );
};

export default NotificationPreferences;
