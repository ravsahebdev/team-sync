import { Bell, RefreshCw } from "lucide-react";
import useNotificationPreferences from "../../hooks/useNotificationPreferences";

const PREFERENCE_ITEMS = [
  {
    key: "taskAssignments",
    title: "Task Assignments",
    description: "Get notified when a task is assigned to you.",
  },
  {
    key: "taskUpdates",
    title: "Task Updates",
    description: "Receive updates when your tasks change status.",
  },
  {
    key: "departmentUpdates",
    title: "Department Updates",
    description: "Stay informed about department activities.",
  },
  {
    key: "teamActivity",
    title: "Team Activity",
    description: "Get notified about important team activities.",
  },
  {
    key: "emailNotifications",
    title: "Email Notifications",
    description: "Receive important updates through email.",
  },
];

const NotificationPreferences = () => {
  const {
    preferences,
    isLoading,
    isError,
    isSaving,
    pendingKey,
    togglePreference,
    refetch,
  } = useNotificationPreferences();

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
        {PREFERENCE_ITEMS.map((item) => {
          const isChecked = Boolean(preferences[item.key]);
          const isDisabled = isLoading || (isSaving && pendingKey === item.key);

          return (
            <label
              key={item.key}
              className={`flex items-center justify-between gap-4 ${
                isLoading ? "opacity-60" : "cursor-pointer"
              }`}
            >
              <div>
                <p className="text-sm font-medium text-(--text-primary)">
                  {item.title}
                </p>
                <p className="mt-1 text-xs text-(--text-muted)">
                  {item.description}
                </p>
              </div>

              <span
                className={`relative inline-flex shrink-0 items-center ${
                  isDisabled ? "cursor-not-allowed" : "cursor-pointer"
                }`}
              >
                <input
                  type="checkbox"
                  role="switch"
                  checked={isChecked}
                  disabled={isDisabled}
                  onChange={() => togglePreference(item.key)}
                  className="peer sr-only"
                />

                <span className="h-6 w-11 rounded-full border border-(--border-color) bg-(--bg-hover) transition peer-checked:border-(--tertiary) peer-checked:bg-(--tertiary)/30 peer-focus-visible:ring-2 peer-focus-visible:ring-(--tertiary)/40 peer-disabled:opacity-60" />

                <span className="absolute left-1 size-4 rounded-full bg-(--text-muted) transition-transform peer-checked:translate-x-5 peer-checked:bg-(--tertiary)" />
              </span>
            </label>
          );
        })}
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-(--border-color) pt-4 text-xs text-(--text-muted)">
        <p>
          {isLoading
            ? "Loading your preferences..."
            : isSaving
              ? "Saving preferences..."
              : isError
                ? "Could not load saved preferences."
                : "Changes are saved automatically to your account."}
        </p>

        {isError && (
          <button
            type="button"
            onClick={() => refetch()}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-(--border-color) px-2.5 py-1 text-xs font-medium text-(--text-primary) transition hover:bg-(--bg-hover)"
          >
            <RefreshCw size={12} aria-hidden="true" />
            Retry
          </button>
        )}
      </div>
    </section>
  );
};

export default NotificationPreferences;
