import Skeleton from "../../../../../shared/ui/components/skeleton/Skeleton";

const DashboardSkeleton = () => {
  return (
    <div className="flex flex-col gap-5.5 mt-1.5">
      {/* Dashboard Header Skeleton */}
      <div className="flex flex-col justify-between gap-5 px-1 sm:flex-row sm:items-center">
        <div className="flex flex-col gap-3">
          <Skeleton className="skeleton-shimmer h-10 w-64 rounded-md" />
          <Skeleton className="skeleton-shimmer h-4 w-80 max-w-full rounded-md" />
        </div>

        {/* Date Card */}
        <div className="flex shrink-0 items-center gap-3 rounded-xl border border-(--border-color) bg-(--bg-surface) px-4 py-3">
          <Skeleton className="skeleton-shimmer size-10 rounded-lg" />

          <div className="flex flex-col gap-2">
            <Skeleton className="skeleton-shimmer h-3 w-12 rounded-md" />
            <Skeleton className="skeleton-shimmer h-4 w-24 rounded-md" />
          </div>
        </div>
      </div>

      {/* Dashboard Stats Skeleton */}
      <div className="grid grid-cols-4 gap-4 w-full px-1">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="rounded-xl border border-(--border-color) bg-(--bg-surface) p-4"
          >
            <div className="flex items-center justify-between">
              <Skeleton className="skeleton-shimmer h-4 w-28 rounded-md" />
              <Skeleton className="skeleton-shimmer size-11 rounded-xl" />
            </div>

            <Skeleton className="skeleton-shimmer mt-4 h-9 w-16 rounded-md" />
          </div>
        ))}
      </div>

      {/* Recent Tasks Skeleton */}
      <section className="w-full overflow-hidden rounded-2xl border border-(--border-color) bg-(--bg-surface) p-5 sm:p-7">
        {/* Section Header */}
        <div className="mb-6 mt-1.5 flex items-center justify-between">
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
    </div>
  );
};

export default DashboardSkeleton;
