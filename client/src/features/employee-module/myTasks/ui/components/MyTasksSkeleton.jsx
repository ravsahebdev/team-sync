import { memo } from "react";
import PageHeaderSkeleton from "../../../../../shared/ui/components/skeleton/PageHeaderSkeleton";
import StatsGridSkeleton from "../../../../../shared/ui/components/skeleton/StatsGridSkeleton";
import Skeleton from "../../../../../shared/ui/components/skeleton/Skeleton";

const TASK_SKELETON_ROWS = [1, 2, 3, 4];

const MyTasksSkeleton = () => {
  return (
    <main
      aria-busy="true"
      aria-label="Loading my tasks"
      className="w-full space-y-4 sm:space-y-5.5 pb-8"
    >
      {/* Shared Page Header Skeleton */}
      <PageHeaderSkeleton />

      {/* Shared 4-Card Stats Skeleton (uses StatsCardSkeleton) */}
      <StatsGridSkeleton />

      {/* Toolbar Skeleton */}
      <section className="flex flex-col gap-3 rounded-2xl border border-(--border-color) bg-(--bg-surface) p-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <Skeleton className="h-10.5 w-full rounded-xl sm:max-w-xs" />

        <div className="flex flex-wrap items-center gap-2.5">
          <Skeleton className="h-10 w-28 rounded-xl" />
          <Skeleton className="h-10 w-28 rounded-xl" />
        </div>
      </section>

      {/* Assigned Tasks List Skeleton */}
      <section className="overflow-hidden rounded-2xl border border-(--border-color) bg-(--bg-surface)">
        <div className="flex items-center justify-between border-b border-(--border-color) px-4 py-3.5 sm:px-6">
          <Skeleton className="h-5 w-36 rounded-md" />
        </div>

        <ul className="divide-y divide-(--border-color)/60">
          {TASK_SKELETON_ROWS.map((row) => (
            <li
              key={row}
              className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center sm:p-5"
            >
              <div className="min-w-0 flex-1 space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <Skeleton className="h-4.5 w-48 rounded-md" />
                  <Skeleton className="h-5 w-14 rounded-full" />
                </div>

                <Skeleton className="h-3.5 w-3/4 max-w-md rounded-md" />

                <div className="flex items-center gap-4 pt-0.5">
                  <Skeleton className="h-3 w-24 rounded-md" />
                  <Skeleton className="h-3 w-28 rounded-md" />
                </div>
              </div>

              <Skeleton className="h-10 w-28 shrink-0 rounded-xl" />
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
};

export default memo(MyTasksSkeleton);
