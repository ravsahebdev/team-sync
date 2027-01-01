import { List, Columns3 } from "lucide-react";

const TaskViewToggle = ({ activeView = "list", onViewChange }) => {
  const views = [
    { value: "list", label: "List", icon: List },
    { value: "board", label: "Board", icon: Columns3 },
  ];

  return (
    <div className="flex items-center rounded-md md:rounded-xl border border-(--border-color) bg-(--bg-surface) p-1">
      {views.map(({ value, label, icon: Icon }) => {
        const isActive = activeView === value;

        return (
          <button
            key={value}
            type="button"
            onClick={() => onViewChange?.(value)}
            aria-pressed={isActive}
            className={`flex items-center justify-center gap-2 rounded-lg px-[clamp(12px,1vw,16px)] py-[clamp(6px,1vw,9px)]  text-sm font-semibold transition-all ${
              isActive
                ? "bg-(--primary-button-bg)/20 text-(--primary-button-bg)"
                : "text-(--text-secondary) hover:bg-(--bg-hover) hover:text-(--text-primary)"
            }`}
          >
            <Icon className="size-4 sm:size-4.75" />
            {label}
          </button>
        );
      })}
    </div>
  );
};

export default TaskViewToggle;
