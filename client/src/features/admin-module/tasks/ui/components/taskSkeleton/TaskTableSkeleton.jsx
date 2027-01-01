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
          <col className="w-[24%]" />
          <col className="w-[12%]" />
          <col className="w-[18%]" />
          <col className="w-[14%]" />
          <col className="w-[10%]" />
        </colgroup>

        {/* Table Header */}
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
                  className={`h-6 ${heading.width} ${
                    index === 0 ? "" : "mx-auto"
                  } rounded-md`}
                />
              </th>
            ))}
          </tr>
        </thead>

        {/* Table Rows */}
        <tbody>
          {Array.from({ length: rows }).map((_, index) => (
            <tr key={index}>
              {/* Task */}
              <td className="border-b border-(--table-border) py-7 pl-5">
                <Skeleton className="h-6 w-[clamp(100px,14vw,150px)] max-w-full rounded-md" />
              </td>

              {/* Assignee */}
              <td className="border-b border-(--table-border)">
                <div className="flex items-center gap-2.5">
                  <Skeleton className="h-12 w-12 shrink-0 rounded-full" />

                  <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                    <Skeleton className="h-5 w-[clamp(75px,10vw,110px)] max-w-full rounded-md" />
                    <Skeleton className="h-4 w-[clamp(90px,12vw,140px)] max-w-full rounded-md" />
                  </div>
                </div>
              </td>

              {/* Priority */}
              <td className="border-b border-(--table-border) text-center">
                <Skeleton className="mx-auto h-8.5 w-[clamp(72px,7vw,92px)] rounded-full" />
              </td>

              {/* Status */}
              <td className="border-b border-(--table-border) text-center">
                <Skeleton className="mx-auto h-8.5 w-[clamp(88px,9vw,118px)] rounded-full" />
              </td>

              {/* Due Date */}
              <td className="border-b border-(--table-border)">
                <div className="flex items-center gap-2">
                  <Skeleton className="h-5 w-5 shrink-0 rounded-md" />
                  <Skeleton className="h-5 w-[clamp(76px,8vw,96px)] rounded-md" />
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
