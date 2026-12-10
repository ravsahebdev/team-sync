import { memo } from "react";
import Skeleton from "../../../../../shared/ui/components/skeleton/Skeleton";

const RecentTasksSkeleton = () => {
  return (
    <section className="w-full overflow-hidden rounded-2xl border border-(--border-color) bg-(--bg-surface) p-5 sm:p-7">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Skeleton className="skeleton-shimmer size-7 rounded-lg" />
          <Skeleton className="skeleton-shimmer h-6 w-32 rounded-md" />
        </div>

        <Skeleton className="skeleton-shimmer h-9 w-24 rounded-lg" />
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <div className="min-w-[650px]">
          {/* Table Heading */}
          <div className="grid grid-cols-[2fr_1.5fr_1.2fr_1fr] gap-4 rounded-xl bg-(--bg-hover) px-5 py-3">
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton
                key={index}
                className="skeleton-shimmer h-4 w-20 rounded-md"
              />
            ))}
          </div>

          {/* Task Rows */}
          <div className="mt-2 divide-y divide-(--border-color)">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="grid grid-cols-[2fr_1.5fr_1.2fr_1fr] items-center gap-4 rounded-lg px-5 py-4"
              >
                {/* Task Title */}
                <div className="flex items-center gap-3">
                  <Skeleton className="skeleton-shimmer size-6 shrink-0 rounded-md" />
                  <Skeleton className="skeleton-shimmer h-4 w-36 rounded-md" />
                </div>

                {/* Assigned To */}
                <div className="flex items-center gap-3">
                  <Skeleton className="skeleton-shimmer size-9 shrink-0 rounded-full" />
                  <Skeleton className="skeleton-shimmer h-4 w-24 rounded-md" />
                </div>

                {/* Priority */}
                <Skeleton className="skeleton-shimmer h-9 w-20 rounded-full" />

                {/* Status */}
                <Skeleton className="skeleton-shimmer h-9 w-24 rounded-full" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(RecentTasksSkeleton);
