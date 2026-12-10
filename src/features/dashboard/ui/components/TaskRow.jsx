import { ClipboardList } from "lucide-react";

const TaskRow = ({
  getPriorityStyle,
  getStatusStyle,
  getPriorityIcon,
  getInitials,
  recentTasks,
}) => {
  /* Task Rows */
  return (
    <div className="mt-2 divide-y divide-(--border-color)">
      {recentTasks.length > 0 ? (
        recentTasks.map((task) => {
          const assignedName =
            task.assignedTo?.name || task.assignedToName || "Unassigned";

          return (
            <div
              key={task._id}
              className="grid grid-cols-[2fr_1.5fr_1.2fr_1fr] items-center rounded-lg px-5 py-4 transition-colors hover:bg-(--bg-hover)"
            >
              {/* Task Title */}
              <div className="flex min-w-0 items-center gap-3">
                <ClipboardList
                  size={23}
                  className="shrink-0 text-(--text-secondary)"
                />
                <span className="truncate text-sm font-medium text-(--text-primary) sm:text-base">
                  {task.title || "Untitled Task"}
                </span>
              </div>

              {/* Assigned To */}
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-xs font-semibold text-indigo-300">
                  {getInitials(assignedName)}
                </div>
                <span className="truncate text-sm text-(--text-primary)">
                  {assignedName}
                </span>
              </div>

              {/* Priority */}
              <div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold capitalize ${getPriorityStyle(task.priority)}`}
                >
                  {getPriorityIcon(task.priority)}
                  {task.priority || "Unknown"}
                </span>
              </div>

              {/* Status */}
              <div>
                <span
                  className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold capitalize ${getStatusStyle(task.status)}`}
                >
                  <span className="size-2.5 rounded-full bg-current" />
                  {task.status === "in-progress"
                    ? "In Progress"
                    : task.status || "Unknown"}
                </span>
              </div>
            </div>
          );
        })
      ) : (
        <div className="py-12 text-center text-sm text-(--text-muted)">
          No recent tasks found.
        </div>
      )}
    </div>
  );
};

export default TaskRow;
