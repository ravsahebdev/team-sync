import { memo } from "react";

const OverallProgressSkeleton = () => {
  return (
    <div className="animate-pulse rounded-xl border border-(--border-color) bg-(--bg-surface) p-5">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="skeleton-shimmer h-5 w-36 rounded-md" />

        <div className="skeleton-shimmer h-4 w-40 rounded-md" />
      </div>

      {/* Progress Bar */}
      <div className="skeleton-shimmer mt-4.25 h-2 w-full overflow-hidden rounded-full" />

      {/* Status Legend */}
      <div className="mt-7 flex flex-wrap items-center gap-6">
        {/* Completed */}
        <div className="flex items-center gap-2">
          <div className="skeleton-shimmer h-3 w-3 rounded-full" />
          <div className="skeleton-shimmer h-4 w-24 rounded-md" />
        </div>

        {/* In Progress */}
        <div className="flex items-center gap-2">
          <div className="skeleton-shimmer h-3 w-3 rounded-full" />
          <div className="skeleton-shimmer h-4 w-28 rounded-md" />
        </div>

        {/* To Do */}
        <div className="flex items-center gap-2">
          <div className="skeleton-shimmer h-3 w-3 rounded-full" />
          <div className="skeleton-shimmer h-4 w-16 rounded-md" />
        </div>
      </div>
    </div>
  );
};

export default memo(OverallProgressSkeleton);
