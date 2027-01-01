import { ClipboardList } from "lucide-react";

import {
  getPriorityStyle,
  getStatusStyle,
  getPriorityIcon,
  getInitials,
} from "../../utils/taskUtils";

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
                    className={`max-w-70 truncate text-sm md:text-[clamp(12px,1.7vw,16px)] font-medium text-(--text-primary)`}
                    title={task.title || "Untitled Task"}
                  >
                    {task.title || "Untitled Task"}
                  </span>
                </div>
              </td>

              {/* Assigned To */}
              <td className="py-4 text-center">
                <div className="flex items-center gap-[clamp(8px,1.2vw,12px)]">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-xs font-semibold text-indigo-500">
                    {getInitials(assignedName)}
                  </div>

                  <span className={`max-w-40 truncate text-sm md:text-[clamp(13px,1.7vw,16px)] text-(--text-primary)`}>
                    {assignedName}
                  </span>
                </div>
              </td>

              {/* Priority */}
              <td className="px-5 py-4 text-center">
                <span
                  className={`inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-2 text-sm md:text-[clamp(12.5px,1.7vw,14px)] font-semibold capitalize ${getPriorityStyle(task.priority)}`}
                >
                  {getPriorityIcon(task.priority)}
                  {task.priority || "Unknown"}
                </span>
              </td>

              {/* Status */}
              <td className="py-4 text-center">
                <span
                  className={`inline-flex items-center justify-center gap-2 rounded-full px-3 py-2 text-sm md:text-[clamp(12.5px,1.7vw,14px)] font-semibold capitalize ${getStatusStyle(task.status)}`}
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
