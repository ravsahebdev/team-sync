import PageHeaderSkeleton from "../../../../../shared/ui/components/skeleton/PageHeaderSkeleton";
import Skeleton from "../../../../../shared/ui/components/skeleton/Skeleton";
import StatsCardSkeleton from "../../../../../shared/ui/components/skeleton/StatsCardSkeleton";
import RecentTaskSkeleton from "./RecentTaskSkeleton";

const DashboardSkeleton = () => {
  return (
    <div className="flex flex-col gap-4 sm:gap-5.5">
      {/* Dashboard Header */}
      <div className="flex flex-row items-center justify-between gap-1">
        <PageHeaderSkeleton />

        {/* Date */}
        <div className="flex shrink-0 items-center gap-[clamp(4px,2vw,9px)] rounded-md sm:rounded-xl border border-(--border-color) bg-(--bg-surface) px-[2.2%] py-[clamp(8px,2.2%,11px)] md:px-4.7">
          <div className="flex size-[clamp(30px,6vmin,40px)]  items-center justify-center rounded-lg bg-(--bg-hover)">
            <Skeleton className="size-4 sm:4.75 rounded-sm" />
          </div>

          <div>
            <div className="text-[10px] md:text-xs">
              <Skeleton className="inline-block h-[1em] w-9 rounded-sm" />
            </div>

            <div className="text-xs font-semibold md:text-sm">
              <Skeleton className="inline-block h-[1em] w-15 sm:w-16 lg:w-17 rounded-sm" />
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard Stats */}
      <div
        style={{ "--grid-columns": 4 }}
        className="grid w-full grid-cols-2 gap-[clamp(10px,3vw,14px)] sm:gap-[clamp(8px,1.5vw,16px)] sm:grid-cols-[repeat(var(--grid-columns),minmax(0,1fr))] lg:px-1"
      >
        {Array.from({ length: 4 }).map((_, index) => (
          <StatsCardSkeleton key={index} />
        ))}
      </div>

      <RecentTaskSkeleton />
    </div>
  );
};

export default DashboardSkeleton;
