import { memo } from "react";
import Skeleton from "./Skeleton";

const StatsCardSkeleton = ({ showExtraInfo = false }) => {
  return (
    <div className="py-[clamp(12px,4vmin,16px)] px-[clamp(8px,3vmin,20px)] sm:px-[clamp(4px,1.8vw,20px)] lg:py-4.5 rounded-xl border border-(--border-color) bg-(--bg-surface)">
      <div className="flex justify-between items-center">
        <div className="text-sm sm:text-[clamp(12px,1.8vw,14px)] md:text-sm whitespace-nowrap">
          <Skeleton className="inline-block h-[1em] w-24 rounded-sm" />
        </div>

        <div className="flex items-center ">
          {showExtraInfo && (
            <div className="text-xs whitespace-nowrap hidden xl:block">
              <Skeleton className="inline-block h-[1em] w-12 rounded-sm" />
            </div>
          )}

          <div className="p-1 md:p-2 rounded-lg shrink-0">
            <Skeleton className="size-4.5 rounded-sm" />
          </div>
        </div>
      </div>

      <h2 className="mt-3.25 md:mt-4 pl-0.5 md:pl-0 text-2xl md:text-3xl font-bold">
        <Skeleton className="inline-block h-[1em] w-16 rounded-sm" />
      </h2>
    </div>
  );
};

export default memo(StatsCardSkeleton);
