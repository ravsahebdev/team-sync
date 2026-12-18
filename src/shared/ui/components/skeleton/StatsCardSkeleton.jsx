import { memo } from "react";

const StatsCardSkeleton = ({ showExtraInfo = false }) => {
  return (
    <div className="rounded-xl border border-(--border-color) bg-(--bg-surface) p-5 animate-pulse">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="skeleton-shimmer h-[15.90px] w-24 rounded-md" />

        <div className="flex items-center gap-2">
          {showExtraInfo && (
            <div className="skeleton-shimmer h-3 w-16 rounded-md" />
          )}

          {/* Icon */}
          <div className="skeleton-shimmer h-9.5 w-10 shrink-0 rounded-lg" />
        </div>
      </div>

      {/* Value */}
      <div className="skeleton-shimmer mt-4 h-8.5 w-16 rounded-md" />
    </div>
  );
};

export default memo(StatsCardSkeleton);
