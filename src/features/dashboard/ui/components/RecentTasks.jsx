import { memo } from "react";
import { List, ArrowRight } from "lucide-react";
import RecentTasksBody from "./RecentTasksBody";
import ActionButton from "../../../../shared/ui/components/ActionButton";

const RecentTasks = ({ recentTasks = [] }) => {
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
          label="View All"
          icon={ArrowRight}
          iconPosition="right"
          goTo="/home/tasks"
          className="px-3 py-2"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-162.5 table-fixed">
          <thead>
            <tr className="rounded-xl bg-(--bg-hover) text-sm font-semibold text-(--text-secondary)">
              <th
                scope="col"
                className="w-[35%] rounded-l-xl px-5 py-3 text-left"
              >
                Task Title
              </th>
              <th scope="col" className="w-[20%] pr-3  py-3 text-center">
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
