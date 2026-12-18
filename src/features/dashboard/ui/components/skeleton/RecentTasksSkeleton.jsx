import { memo } from "react";
import Skeleton from "../../../../../shared/ui/components/skeleton/Skeleton";

const RecentTasksSkeleton = () => {
  return (
    <section className="w-full overflow-hidden rounded-2xl border border-(--border-color) bg-(--bg-surface) p-5 sm:p-7">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Skeleton className="size-7 rounded-lg" />
          <Skeleton className="h-6 w-32 rounded-md" />
        </div>

        <Skeleton className="h-9 w-24 rounded-lg" />
      </div>

      {/* Table */}
      <div className="overflow-x-auto mt-8">
        <table className="w-full min-w-162.5 table-fixed">
          {/* Table Heading */}
          <thead>
            <tr className="rounded-xl bg-(--bg-hover)">
              <th className="w-[35%] rounded-l-xl px-5 py-3 text-left">
                <Skeleton className="h-5 w-24 rounded-md" />
              </th>

              <th className="w-[20%] px-5 py-3 pl-7 text-left">
                <Skeleton className="h-5 w-24 rounded-md" />
              </th>

              <th className="w-[25%] px-5 py-3 text-center">
                <Skeleton className="mx-auto h-5 w-20 rounded-md" />
              </th>

              <th className="w-[20%] rounded-r-xl px-5 py-3 text-center">
                <Skeleton className="mx-auto h-5 w-16 rounded-md" />
              </th>
            </tr>
          </thead>

          {/* Task Rows */}
          <tbody>
            {Array.from({ length: 5 }).map((_, index) => (
              <tr key={index} className="border-b border-(--border-color)">
                {/* Task Title */}
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <Skeleton className="size-[21px] shrink-0 rounded-md" />
                    <Skeleton className="h-5 w-36 max-w-full rounded-md" />
                  </div>
                </td>

                {/* Assigned To */}
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <Skeleton className="size-9 shrink-0 rounded-full" />
                    <Skeleton className="h-4 w-24 rounded-md" />
                  </div>
                </td>

                {/* Priority */}
                <td className="px-5 py-4 text-center">
                  <Skeleton className="mx-auto h-9 w-24 rounded-full" />
                </td>

                {/* Status */}
                <td className="px-5 py-4 text-center">
                  <Skeleton className="mx-auto h-9 w-28 rounded-full" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default memo(RecentTasksSkeleton);
