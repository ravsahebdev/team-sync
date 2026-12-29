import { memo } from "react";
import Skeleton from "./Skeleton";

const PageHeaderSkeleton = ({
  showAction = false,
  showViewToggle = false,
  className,
}) => {
  return (
    <div
      className={`flex flex-col px-1 justify-between relative sm:h-20 md:flex-row sm:px-[clamp(4px,1vw,8px)] ${className}`}
    >
      {/* Heading + Subtitle */}
      <div className="min-w-0 space-y-2 h-22 sm:space-y-3 sm:h-auto sm:relative top-4 mt-1 sm:mt-0">
        <h1 className="mt-5 sm:mt-0">
          <Skeleton className="h-[clamp(1.6rem,3.2vw,2rem)] w-[clamp(110px,35vw,260px)] rounded-md" />
        </h1>

        <div className="text-sm w-[min(60vw,400px)] sm:text-base text-(--text-secondary)">
          <Skeleton className="h-[1em] w-full max-w-100 rounded-md" />
        </div>
      </div>

      {/* Actions */}
      {(showAction || showViewToggle) && (
        <div className="flex shrink-0 items-center gap-3">
          {/* List / Board Toggle */}
          {showViewToggle && (
            <div className="flex gap-2 items-center rounded-xl border border-(--border-color) bg-(--bg-surface) p-1">
              {/* List Button */}
              <div className="flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg border border-(--border-color) bg-(--bg-surface)  px-[clamp(12px,1vw,16px)] py-[clamp(5px,1vw,9px)]">
                <Skeleton className="size-[clamp(14px,1.4vw,18px)] rounded-md" />
                <Skeleton className="h-2 w-[clamp(22px,4vw,50px)] rounded-md" />
              </div>

              {/* Board Button */}
              <div className="flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg border border-(--border-color) bg-(--bg-surface)  px-[clamp(12px,1vw,16px)] py-[clamp(5px,1vw,9px)]">
                <Skeleton className="size-[clamp(14px,1.4vw,18px)] rounded-md" />
                <Skeleton className="h-2 w-[clamp(22px,4vw,50px)] rounded-md" />
              </div>
            </div>
          )}

          {/* Action Button */}
          {showAction && (
            <div className="flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-(--border-color) bg-(--bg-surface) px-[clamp(14px,5vw,18px)] py-[clamp(8px,1vw,10px)]">
              <Skeleton className="size-[clamp(16px,1.4vw,20px)] rounded-md" />
              <Skeleton className="h-4 w-[clamp(45px,5vw,80px)] rounded-md" />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default memo(PageHeaderSkeleton);
