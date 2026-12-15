import { memo } from "react";

const TaskToolbarSkeleton = () => {
  return (
    <div className="flex flex-col gap-4 p-6 animate-pulse">
      {/* Search Input */}
      <div className="skeleton-shimmer h-11 w-full max-w-md rounded-lg" />

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Status Filter */}
        <div className="skeleton-shimmer h-10 w-36 rounded-lg" />

        {/* Priority Filter */}
        <div className="skeleton-shimmer h-10 w-36 rounded-lg" />

        {/* Assignee Filter */}
        <div className="skeleton-shimmer h-10 w-40 rounded-lg" />

        {/* Reset Filters */}
        <div className="skeleton-shimmer h-9 w-28 rounded-lg" />
      </div>
    </div>
  );
};

export default memo(TaskToolbarSkeleton);
