import {
  Bell,
  Building2,
  CheckCircle2,
  ClipboardList,
  Mail,
  RefreshCw,
  Users,
} from "lucide-react";
import useNotificationPreferences from "../../hooks/useNotificationPreferences";

const PREFERENCE_ITEMS = [
  {
    key: "taskAssignments",
    title: "Task Assignments",
    description: "Get notified immediately when a task is assigned to you.",
    icon: ClipboardList,
  },
  {
    key: "taskUpdates",
    title: "Task Updates",
    description: "Receive alerts when your task status moves across stages.",
    icon: CheckCircle2,
  },
  {
    key: "departmentUpdates",
    title: "Department Updates",
    description: "Stay informed about department memberships and changes.",
    icon: Building2,
  },
  {
    key: "teamActivity",
    title: "Team Activity",
    description: "Know when new teammates join your organization workspace.",
    icon: Users,
  },
  {
    key: "emailNotifications",
    title: "Email Notifications",
    description: "Receive important workspace summaries via email.",
    icon: Mail,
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

  const enabledCount = PREFERENCE_ITEMS.filter((item) =>
    Boolean(preferences[item.key]),
  ).length;

  return (
    <section className="space-y-6 rounded-2xl border border-(--border-color) bg-(--bg-surface) p-5 sm:p-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-3 border-b border-(--border-color) pb-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3.5">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-(--tertiary)/10 text-(--tertiary)">
            <Bell size={20} aria-hidden="true" />
          </div>

          <div>
            <h2 className="text-base font-semibold text-(--text-primary)">
              Notification Preferences
            </h2>
            <p className="mt-0.5 text-xs text-(--text-muted)">
              Control which real-time alerts appear in your notification center.
            </p>
          </div>
        </div>

        <span className="inline-flex w-fit items-center rounded-full border border-(--tertiary)/25 bg-(--tertiary)/10 px-3 py-1 text-xs font-semibold text-(--tertiary) tabular-nums">
          {enabledCount} of {PREFERENCE_ITEMS.length} enabled
        </span>
      </div>

      {/* Preference Rows */}
      <div className="space-y-3">
        {PREFERENCE_ITEMS.map((item) => {
          const Icon = item.icon;
          const isChecked = Boolean(preferences[item.key]);
          const isDisabled = isLoading || (isSaving && pendingKey === item.key);

          return (
            <label
              key={item.key}
              className={`flex items-center justify-between gap-4 rounded-xl border p-4 transition ${
                isChecked
                  ? "border-(--tertiary)/30 bg-(--bg-main)"
                  : "border-(--border-color) bg-(--bg-main)/70 hover:border-(--border-color)"
              } ${isLoading ? "opacity-60" : "cursor-pointer hover:border-(--tertiary)/40"}`}
            >
              <div className="flex min-w-0 items-start gap-3.5">
                <div
                  className={`flex size-9 shrink-0 items-center justify-center rounded-lg transition ${
                    isChecked
                      ? "bg-(--tertiary)/15 text-(--tertiary)"
                      : "bg-(--bg-hover) text-(--text-muted)"
                  }`}
                >
                  <Icon size={17} aria-hidden="true" />
                </div>

                <div className="min-w-0">
                  <p className="text-sm font-medium text-(--text-primary)">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-5 text-(--text-muted)">
                    {item.description}
                  </p>
                </div>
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

                <span className="h-6 w-11 rounded-full border border-(--border-color) bg-(--bg-hover) transition peer-checked:border-(--tertiary) peer-checked:bg-(--tertiary)/30 peer-focus-visible:ring-2 peer-focus-visible:ring-(--tertiary)/50 peer-disabled:opacity-60" />

                <span className="absolute left-1 size-4 rounded-full bg-(--text-muted) transition-transform peer-checked:translate-x-5 peer-checked:bg-(--tertiary)" />
              </span>
            </label>
          );
        })}
      </div>

      {/* Sync Footer */}
      <div className="flex items-center justify-between gap-3 border-t border-(--border-color) pt-4 text-xs text-(--text-muted)">
        <p>
          {isLoading
            ? "Loading your preferences..."
            : isSaving
              ? "Saving changes..."
              : isError
                ? "Could not load saved preferences."
                : "All changes sync automatically with your account."}
        </p>

        {isError && (
          <button
            type="button"
            onClick={() => refetch()}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-(--border-color) px-2.5 py-1 text-xs font-medium text-(--text-primary) transition hover:bg-(--bg-hover)"
          >
            <RefreshCw size={12} aria-hidden="true" />
            <span>Retry</span>
          </button>
        )}
      </div>
    </section>
  );
};

export default NotificationPreferences;
