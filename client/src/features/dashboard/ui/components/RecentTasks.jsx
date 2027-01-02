import { memo } from "react";
import { useSelector } from "react-redux";
import { List, ArrowRight, ClipboardList } from "lucide-react";
 
import RecentTasksBody from "./RecentTasksBody";
import {
  getPriorityStyle,
  getStatusStyle,
  getPriorityIcon,
  getInitials,
} from "../../utils/taskUtils";
import ActionButton from "../../../../shared/ui/components/buttons/ActionButton";

const RecentTasks = ({ recentTasks = [] }) => {
  const isAdmin = useSelector((store) => store.auth.employee?.role === "admin");
  const tasks = recentTasks ?? [];

  return (
    <section className="w-full overflow-hidden rounded-2xl border border-(--border-color) bg-(--bg-surface) p-5 sm:p-7">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <List size={27} strokeWidth={2.5} className="text-(--text-primary)" />
          <h2 className="text-lg font-bold text-(--text-primary) sm:text-xl">
            Recent Tasks
          </h2>
        </div>

        <ActionButton
          label={isAdmin ? "View All" : "My Tasks"}
          icon={ArrowRight}
          iconPosition="right"
          goTo={isAdmin ? "/home/tasks" : "/home/myTask"}
          className="px-[clamp(8px,3vw,12px)] py-[clamp(5px,2.7vw,8px)]"
        />
      </div>

      {/* Responsive Cards (below md) */}
      <div className="flex flex-col gap-3 md:hidden">
        {tasks.length > 0 ? (
          tasks.map((task) => {
            const assignedName =
              task.assignedTo?.name || task.assignedToName || "Unassigned";

            return (
              <div
                key={task._id}
                className="flex flex-col gap-3 rounded-xl border border-(--border-color) bg-(--bg-surface) p-4 sm:p-5 sm:gap-4"
              >
                {/* Top Row: Title + Status */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <ClipboardList
                      size={18}
                      className="shrink-0 text-(--text-secondary)"
                    />
                    <span
                      className="truncate text-sm font-medium text-(--text-primary)"
                      title={task.title || "Untitled Task"}
                    >
                      {task.title || "Untitled Task"}
                    </span>
                  </div>

                  <span
                    className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full px-2.5 py-1.25 text-xs font-semibold capitalize ${getStatusStyle(task.status)}`}
                  >
                    <span className="size-2 rounded-full bg-current" />
                    {task.status?.toLowerCase().replaceAll("-", " ") ||
                      "Unknown"}
                  </span>
                </div>

                {/* Bottom Row: Assigned To + Priority */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-xs font-semibold text-indigo-500">
                      {getInitials(assignedName)}
                    </div>
                    <span className="truncate text-sm text-(--text-secondary)">
                      {assignedName}
                    </span>
                  </div>

                  <span
                    className={`inline-flex shrink-0 items-center justify-center gap-1 rounded-full px-2.5 py-1.25 text-xs font-semibold capitalize ${getPriorityStyle(task.priority)}`}
                  >
                    {getPriorityIcon(task.priority)}
                    {task.priority || "Unknown"}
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

      {/* Desktop Table (md and above) */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-162.5 table-fixed">
          <thead>
            <tr className="rounded-xl bg-(--bg-hover) text-sm font-semibold text-(--text-secondary)">
              <th
                scope="col"
                className="w-[35%] rounded-l-xl px-5 py-3 text-left"
              >
                Task Title
              </th>
              <th scope="col" className="w-[20%] pr-6 py-3 text-center">
                Assigned To
              </th>
              <th scope="col" className="w-[25%] px-5 py-3 text-center">
                Priority
              </th>
              <th
                scope="col"
                className="w-[20%] rounded-r-xl px-5 py-3 text-center"
              >
                Status
              </th>
            </tr>
          </thead>

          <RecentTasksBody recentTasks={tasks} />
        </table>
      </div>
    </section>
  );
};

export default memo(RecentTasks);
