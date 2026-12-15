import { memo } from "react";

const PageHeaderSkeleton = ({
  showAction = false,
  showViewToggle = false,
  className = "",
}) => {
  return (
    <div
      className={`flex items-center justify-between gap-4 mt-2.5 px-1 animate-pulse ${className}`}
    >
      {/* Heading & Subtitle */}
      <div className="min-w-0 flex-1">
        <div className="skeleton-shimmer h-10 w-52 max-w-full rounded-md" />

        <div className="skeleton-shimmer mt-2 h-4 w-72 max-w-full rounded-md" />
      </div>

      {/* Actions */}
      {(showAction || showViewToggle) && (
        <div className="flex shrink-0 items-center gap-3">
          {/* Task View Toggle */}
          {showViewToggle && (
            <div className="flex items-center rounded-xl border border-(--border-color) bg-(--bg-surface) p-1">
              {/* List Button */}
              <div className="flex h-10.5 items-center justify-center gap-2 rounded-lg px-4">
                <div className="skeleton-shimmer h-4.75 w-4.75 shrink-0 rounded-sm" />
                <div className="skeleton-shimmer h-4 w-6 rounded-sm" />
              </div>

              {/* Board Button */}
              <div className="flex h-10.5 items-center justify-center gap-2 rounded-lg px-4">
                <div className="skeleton-shimmer h-4.75 w-4.75 shrink-0 rounded-sm" />
                <div className="skeleton-shimmer h-4 w-9 rounded-sm" />
              </div>
            </div>
          )}

          {/* Action Button */}
          {showAction && (
            <div className="skeleton-shimmer flex h-11 w-36 shrink-0 items-center justify-center gap-2 rounded-lg">
              <div className="h-5 w-5 rounded-md bg-(--border-color)" />
              <div className="h-4 w-20 rounded-md bg-(--border-color)" />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default memo(PageHeaderSkeleton);
