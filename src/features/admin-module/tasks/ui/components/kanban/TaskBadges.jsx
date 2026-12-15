import { CircleUserRound } from "lucide-react";

export const TaskStatusBadge = ({ status }) => {
  const styles = {
    todo: "bg-slate-500/10 text-slate-500",
    "in-progress": "bg-blue-500/10 text-blue-500",
    completed: "bg-green-500/10 text-green-500",
  };

  const labels = {
    todo: "To Do",
    "in-progress": "In Progress",
    completed: "Completed",
  };

  return (
    <span
      className={`inline-flex rounded-md px-2.5 py-1 text-xs font-semibold ${
        styles[status] || "bg-(--bg-hover) text-(--text-secondary)"
      }`}
    >
      {labels[status] || status || "Unknown"}
    </span>
  );
};

export const TaskPriorityBadge = ({ priority }) => {
  const styles = {
    low: "bg-green-500/10 text-green-500",
    medium: "bg-amber-500/10 text-amber-500",
    high: "bg-red-500/10 text-red-500",
  };

  return (
    <span
      className={`inline-flex rounded-md px-2.5 py-1 text-xs font-semibold capitalize ${
        styles[priority] || "bg-(--bg-hover) text-(--text-secondary)"
      }`}
    >
      {priority || "Normal"}
    </span>
  );
};

export const AssigneeAvatar = ({ name, avatar, showName = false }) => {
  const initials = name
    ? name
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map((word) => word[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "?";

  return (
    <div className="flex items-center gap-2">
      {avatar ? (
        <img
          src={avatar}
          alt={name || "Assignee"}
          className="h-8 w-8 rounded-full object-cover"
        />
      ) : (
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-(--primary-button-bg)/15 text-xs font-bold text-(--primary-button-bg)">
          {name ? initials : <CircleUserRound size={17} />}
        </div>
      )}

      {showName && (
        <span className="text-xs font-medium text-(--text-secondary)">
          {name || "Unassigned"}
        </span>
      )}
    </div>
  );
};
