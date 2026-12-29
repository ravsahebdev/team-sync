import { useId } from "react";
import {
  Check,
  Circle,
  Building2,
  UserRound,
  Users,
  ClipboardCheck,
} from "lucide-react";

const SetupChecklist = ({ formData, selectedManager }) => {
  const progressLabelId = useId();
  const checklist = [
    {
      label: "Department name",
      description: "Add a department name",
      completed: Boolean(formData.name?.trim()),
      icon: Building2,
    },
    {
      label: "Description",
      description: "Describe the department",
      completed: Boolean(formData.description?.trim()),
      icon: ClipboardCheck,
    },
    {
      label: "Assign manager",
      description: "Choose a department manager",
      completed: Boolean(selectedManager),
      icon: UserRound,
    },
    {
      label: "Add team members",
      description: "Select employees for this team",
      completed: (formData.employees?.length || 0) > 0,
      icon: Users,
    },
  ];

  const completedCount = checklist.filter((item) => item.completed).length;

  const progress = (completedCount / checklist.length) * 100;
  const roundedProgress = Math.round(progress);

  return (
    <section className="rounded-2xl border border-(--border-color) bg-(--bg-surface) p-5 shadow-(--shadow-md)">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="font-semibold text-(--text-primary)">
            Setup Checklist
          </h3>
          <p className="mt-1 text-sm text-(--text-muted)">
            Complete these steps to set up your department.
          </p>
        </div>

        <span className="shrink-0 rounded-lg bg-(--tertiary)/10 px-3 py-1.5 text-xs font-semibold text-(--tertiary)">
          {completedCount}/{checklist.length}
        </span>
      </div>

      {/* Progress */}
      <div className="mt-5">
        <div className="mb-2 flex items-center justify-between text-xs">
          <span
            id={progressLabelId}
            className="font-medium text-(--text-secondary)"
          >
            Completion progress
          </span>
          <span className="font-semibold tabular-nums text-(--tertiary)">
            {roundedProgress}%
          </span>
        </div>

        <div
          role="progressbar"
          aria-labelledby={progressLabelId}
          aria-valuenow={roundedProgress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuetext={`${roundedProgress}% (${completedCount} of ${checklist.length} steps completed)`}
          className="h-2 overflow-hidden rounded-full bg-(--bg-hover)"
        >
          <div
            className="h-full rounded-full bg-(--tertiary) transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Checklist items */}
      <div className="mt-5 space-y-3">
        {checklist.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className={`flex items-center gap-3 rounded-xl border p-3 transition-colors ${
                item.completed
                  ? "border-(--success)/20 bg-(--success)/5"
                  : "border-(--border-color) bg-(--bg-main)"
              }`}
            >
              <div
                className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${
                  item.completed
                    ? "bg-(--success)/10 text-(--success)"
                    : "bg-(--bg-hover) text-(--text-muted)"
                }`}
              >
                <Icon size={19} />
              </div>

              <div className="min-w-0 flex-1">
                <p
                  className={`text-sm font-semibold ${
                    item.completed
                      ? "text-(--text-primary)"
                      : "text-(--text-secondary)"
                  }`}
                >
                  {item.label}
                </p>
                <p className="mt-0.5 text-xs text-(--text-muted)">
                  {item.description}
                </p>
              </div>

              {item.completed ? (
                <Check size={19} className="shrink-0 text-(--success)" />
              ) : (
                <Circle size={19} className="shrink-0 text-(--text-muted)" />
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex items-start gap-2 rounded-xl border border-(--tertiary)/15 bg-(--tertiary)/5 p-3">
        <Check size={16} className="mt-0.5 shrink-0 text-(--tertiary)" />
        <p className="text-xs leading-5 text-(--text-secondary)">
          {completedCount === checklist.length
            ? "Everything is ready! Your department setup is complete."
            : "Complete all the steps above to prepare your department for creation."}
        </p>
      </div>
    </section>
  );
};

export default SetupChecklist;
