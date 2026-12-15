import { memo } from "react";

const KanbanCardSkeleton = () => {
  return (
    <article className="animate-pulse rounded-2xl border border-(--border-color) bg-(--bg-surface) p-4">
      {/* Task Title */}
      <div className="mb-4 flex items-start gap-3">
        <div className="skeleton-shimmer mt-1 h-5 w-5 shrink-0 rounded-md" />
        <div className="skeleton-shimmer h-5 w-3/4 rounded-md" />
      </div>

      {/* Priority & Due Date */}
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="skeleton-shimmer h-7 w-16 rounded-md" />

        <div className="flex items-center gap-2">
          <div className="skeleton-shimmer h-4 w-4 rounded-md" />
          <div className="skeleton-shimmer h-4 w-24 rounded-md" />
        </div>
      </div>

      {/* Assignee & Actions */}
      <div className="flex items-center justify-between gap-2 border-t border-(--border-color) pt-4">
        <div className="flex min-w-0 items-center gap-3">
          <div className="skeleton-shimmer h-8 w-8 shrink-0 rounded-full" />

          <div className="flex flex-col gap-2">
            <div className="skeleton-shimmer h-4 w-24 rounded-md" />
            <div className="skeleton-shimmer h-3 w-28 rounded-md" />
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <div className="skeleton-shimmer h-7 w-7 rounded-lg" />
          <div className="skeleton-shimmer h-7 w-7 rounded-lg" />
        </div>
      </div>
    </article>
  );
};

export default memo(KanbanCardSkeleton);
