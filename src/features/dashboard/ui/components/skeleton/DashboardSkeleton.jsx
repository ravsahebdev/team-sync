import Skeleton from "../../../../../shared/ui/components/skeleton/Skeleton";
import StatsCardSkeleton from "../../../../../shared/ui/components/skeleton/StatsCardSkeleton";
import StatsGrid from "../../../../../shared/ui/components/StatsGrid";
import RecentTasksSkeleton from "./RecentTasksSkeleton";

const DashboardSkeleton = () => {
  return (
    <div className="flex flex-col gap-5.5 mt-[6.4px]">
      {/* Dashboard Header Skeleton */}
      <div className="flex flex-col justify-between gap-5 px-1 sm:flex-row sm:items-center">
        <div className="flex flex-col gap-3">
          <Skeleton className="skeleton-shimmer h-10 w-64 rounded-md" />
          <Skeleton className="skeleton-shimmer h-4 w-80 max-w-full rounded-md" />
        </div>

        {/* Date Card */}
        <div className="flex shrink-0 items-center gap-2 rounded-xl border border-(--border-color) bg-(--bg-surface) px-4 py-3 -mt-1.5">
          <Skeleton className="skeleton-shimmer size-10 rounded-lg" />

          <div className="flex flex-col gap-3">
            <Skeleton className="skeleton-shimmer h-3 w-10 rounded-md" />
            <Skeleton className="skeleton-shimmer h-4 w-18.25 rounded-md" />
          </div>
        </div>
      </div>

      {/* Dashboard Stats Skeleton */}
      <StatsGrid>
        {Array.from({ length: 4 }).map((_, index) => (
          <StatsCardSkeleton key={index} />
        ))}
      </StatsGrid>

      {/* Recent Tasks Skeleton */}
      <RecentTasksSkeleton />
    </div>
  );
};

export default DashboardSkeleton;
