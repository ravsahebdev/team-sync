import { ClipboardList, ChevronUp, Minus, ChevronDown } from "lucide-react";

// Priority styling
const getPriorityStyle = (priority) => {
  switch (priority?.toLowerCase()) {
    case "high":
      return "bg-red-500/15 text-red-400";
    case "medium":
      return "bg-amber-500/15 text-amber-400";
    case "low":
      return "bg-emerald-500/15 text-emerald-400";
    default:
      return "bg-(--bg-hover) text-(--text-secondary)";
  }
};

// Status styling
const getStatusStyle = (status) => {
  switch (status?.toLowerCase()) {
    case "completed":
      return "bg-emerald-500/15 text-emerald-400";
    case "in-progress":
      return "bg-blue-500/15 text-blue-400";
    case "pending":
    case "todo":
      return "bg-cyan-500/15 text-cyan-400";
    default:
      return "bg-(--bg-hover) text-(--text-secondary)";
  }
};

// Priority icon
const getPriorityIcon = (priority) => {
  switch (priority?.toLowerCase()) {
    case "high":
      return <ChevronUp size={17} strokeWidth={3} />;
    case "low":
      return <ChevronDown size={17} strokeWidth={3} />;
    default:
      return <Minus size={17} strokeWidth={3} />;
  }
};

// Employee initials
const getInitials = (name) =>
  name
    ?.split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase() || "NA";

const RecentTasksBody = ({ recentTasks }) => {
  const tasks = recentTasks ?? [];

  return (
    <tbody>
      {tasks.length > 0 ? (
        tasks.map((task) => {
          const assignedName =
            task.assignedTo?.name || task.assignedToName || "Unassigned";

          return (
            <tr
              key={task._id}
              className="transition-colors border-b border-(--border-color)"
            >
              {/* Task Title */}
              <td className="px-5 py-4 text-center">
                <div className="flex min-w-0 items-center gap-3">
                  <ClipboardList
                    size={21}
                    className="shrink-0 text-(--text-secondary)"
                  />

                  <span
                    className="max-w-70 truncate text-sm font-medium text-(--text-primary) sm:text-base"
                    title={task.title || "Untitled Task"}
                  >
                    {task.title || "Untitled Task"}
                  </span>
                </div>
              </td>

              {/* Assigned To */}
              <td className="px-5 py-4 text-center">
                <div className="flex items-center gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-xs font-semibold text-indigo-500">
                    {getInitials(assignedName)}
                  </div>

                  <span className="max-w-36 truncate text-sm text-(--text-primary)">
                    {assignedName}
                  </span>
                </div>
              </td>

              {/* Priority */}
              <td className="px-5 py-4 text-center">
                <span
                  className={`inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold capitalize ${getPriorityStyle(task.priority)}`}
                >
                  {getPriorityIcon(task.priority)}
                  {task.priority || "Unknown"}
                </span>
              </td>

              {/* Status */}
              <td className="px-5 py-4 text-center">
                <span
                  className={`inline-flex items-center justify-center gap-2 rounded-full px-3 py-2 text-sm font-semibold capitalize ${getStatusStyle(task.status)}`}
                >
                  <span className="size-2.5 rounded-full bg-current" />
                  {task.status?.toLowerCase().replaceAll("-", " ") || "Unknown"}
                </span>
              </td>
            </tr>
          );
        })
      ) : (
        <tr>
          <td
            colSpan={4}
            className="py-12 text-center text-sm text-(--text-muted)"
          >
            No recent tasks found.
          </td>
        </tr>
      )}
    </tbody>
  );
};

export default RecentTasksBody;
