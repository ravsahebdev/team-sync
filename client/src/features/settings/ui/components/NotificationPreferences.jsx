import {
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
    <div className="space-y-6">
      <section className="space-y-4">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-base font-semibold text-(--text-primary) sm:text-lg">
              Notification Preferences
            </h2>
            <p className="mt-1 text-xs text-(--text-muted) sm:text-sm">
              Control which real-time alerts appear in your notification center.
            </p>
          </div>

          <span className="inline-flex w-fit items-center rounded-full border border-(--tertiary)/30 bg-(--tertiary)/8 px-3 py-1 text-xs font-medium text-(--tertiary) tabular-nums">
            {enabledCount} of {PREFERENCE_ITEMS.length} enabled
          </span>
        </div>

        <div className="divide-y divide-(--border-color)/60 rounded-2xl border border-(--border-color)/75 bg-(--bg-surface)">
          {PREFERENCE_ITEMS.map((item) => {
            const Icon = item.icon;
            const isChecked = Boolean(preferences[item.key]);
            const isDisabled =
              isLoading || (isSaving && pendingKey === item.key);

            return (
              <label
                key={item.key}
                className={`flex items-center justify-between gap-4 p-4 transition sm:px-5 sm:py-4.5 ${
                  isLoading
                    ? "opacity-60"
                    : "cursor-pointer hover:bg-(--row-hover-bg)/40"
                }`}
              >
                <div className="flex min-w-0 items-start gap-3.5">
                  <div
                    className={`flex size-9 shrink-0 items-center justify-center rounded-lg transition ${
                      isChecked
                        ? "bg-(--tertiary)/12 text-(--tertiary)"
                        : "bg-(--bg-main) text-(--text-muted)"
                    }`}
                  >
                    <Icon size={17} aria-hidden="true" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-(--text-primary)">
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

                  <span className="h-5.5 w-10 rounded-full border border-(--border-color) bg-(--bg-main) transition peer-checked:border-(--tertiary) peer-checked:bg-(--tertiary)/25 peer-focus-visible:ring-2 peer-focus-visible:ring-(--tertiary)/50 peer-disabled:opacity-60" />

                  <span className="absolute left-0.5 size-4 rounded-full bg-(--text-muted) transition-transform peer-checked:translate-x-4.5 peer-checked:bg-(--tertiary)" />
                </span>
              </label>
            );
          })}
        </div>
      </section>

      <div className="flex items-center justify-between gap-3 border-t border-(--border-color)/60 pt-4 text-xs text-(--text-muted)">
        <p>
          {isLoading
            ? "Loading your preferences..."
            : isSaving
              ? "Saving changes..."
              : isError
                ? "Could not load saved preferences."
                : "Changes sync automatically to your TeamSync account."}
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
    </div>
  );
};

export default NotificationPreferences;
