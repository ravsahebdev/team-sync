import { memo } from "react";

const TaskTableSkeleton = ({ rows = 5 }) => {
  return (
    <div className="w-full overflow-hidden">
      <table className="w-full table-fixed border-separate border-spacing-0 bg-(--bg-surface)">
        <colgroup>
          <col className="w-[22%]" />
          <col className="w-[20%]" />
          <col className="w-[15%]" />
          <col className="w-[16%]" />
          <col className="w-[17%]" />
          <col className="w-[10%]" />
        </colgroup>

        {/* Table Header */}
        <thead>
          <tr className="bg-(--table-header-bg)">
            {[
              "Task",
              "Assignee",
              "Priority",
              "Status",
              "Due Date",
              "Actions",
            ].map((heading, index) => (
              <th
                key={heading}
                className={`py-5 ${
                  index === 0
                    ? "pl-6 text-left"
                    : index === 1
                      ? "pr-5 text-center"
                      : "text-center"
                }`}
              >
                <span className="text-(--text-primary)">{heading}</span>
              </th>
            ))}
          </tr>
        </thead>

        {/* Skeleton Rows */}
        <tbody>
          {Array.from({ length: rows }).map((_, index) => (
            <tr key={index} className="animate-pulse">
              {/* Task */}
              <td className="border-b border-(--table-border) p-7">
                <div className="skeleton-shimmer h-5 w-36 max-w-full rounded-md" />
              </td>

              {/* Assignee */}
              <td className="border-b border-(--table-border)">
                <div className="flex items-center gap-3">
                  <div className="skeleton-shimmer h-12 w-12 shrink-0 rounded-full" />

                  <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <div className="skeleton-shimmer h-4 w-24 max-w-full rounded-md" />
                    <div className="skeleton-shimmer h-3 w-28 max-w-full rounded-md" />
                  </div>
                </div>
              </td>

              {/* Priority */}
              <td className="border-b border-(--table-border) text-center">
                <div className="skeleton-shimmer mx-auto h-9 w-24 rounded-full" />
              </td>

              {/* Status */}
              <td className="border-b border-(--table-border) text-center">
                <div className="skeleton-shimmer mx-auto h-9 w-28 rounded-full" />
              </td>

              {/* Due Date */}
              <td className="border-b border-(--table-border) px-5">
                <div className="flex items-center gap-3">
                  <div className="skeleton-shimmer h-5 w-5 shrink-0 rounded-md" />
                  <div className="skeleton-shimmer h-4 w-24 rounded-md" />
                </div>
              </td>

              {/* Actions */}
              <td className="border-b border-(--table-border) text-center">
                <div className="skeleton-shimmer mx-auto h-8 w-8 rounded-md" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default memo(TaskTableSkeleton);
