import { memo } from "react";
import Skeleton from "../../../../../../shared/ui/components/skeleton/Skeleton";

const TaskTableSkeleton = ({ rows = 5 }) => {
  const headings = [
    { label: "Task", width: "w-10" },
    { label: "Assignee", width: "w-[72px]" },
    { label: "Priority", width: "w-[54px]" },
    { label: "Status", width: "w-12" },
    { label: "Due Date", width: "w-[62px]" },
    { label: "Actions", width: "w-[52px]" },
  ];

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

        {/* Table Header Skeleton */}
        <thead>
          <tr className="bg-(--table-header-bg)">
            {headings.map((heading, index) => (
              <th
                key={heading.label}
                className={`py-5 ${
                  index === 0
                    ? "pl-6 text-left"
                    : index === 1
                      ? "pr-5 text-center"
                      : "text-center"
                }`}
              >
                <Skeleton
                  className={`h-5 ${heading.width} ${
                    index === 0 ? "" : "mx-auto"
                  } rounded-md`}
                />
              </th>
            ))}
          </tr>
        </thead>

        {/* Skeleton Rows */}
        <tbody>
          {Array.from({ length: rows }).map((_, index) => (
            <tr key={index}>
              {/* Task */}
              <td className="border-b border-(--table-border) p-7">
                <Skeleton className="h-5 w-36 max-w-full rounded-md" />
              </td>

              {/* Assignee */}
              <td className="border-b border-(--table-border)">
                <div className="flex items-center gap-3">
                  <Skeleton className="h-12 w-12 shrink-0 rounded-full" />

                  <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <Skeleton className="h-4 w-24 max-w-full rounded-md" />
                    <Skeleton className="h-3 w-28 max-w-full rounded-md" />
                  </div>
                </div>
              </td>

              {/* Priority */}
              <td className="border-b border-(--table-border) text-center">
                <Skeleton className="mx-auto h-9 w-24 rounded-full" />
              </td>

              {/* Status */}
              <td className="border-b border-(--table-border) text-center">
                <Skeleton className="mx-auto h-9 w-28 rounded-full" />
              </td>

              {/* Due Date */}
              <td className="border-b border-(--table-border) px-5">
                <div className="flex items-center gap-3">
                  <Skeleton className="h-5 w-5 shrink-0 rounded-md" />
                  <Skeleton className="h-4 w-24 rounded-md" />
                </div>
              </td>

              {/* Actions */}
              <td className="border-b border-(--table-border) text-center">
                <Skeleton className="mx-auto h-8 w-8 rounded-md" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default memo(TaskTableSkeleton);
