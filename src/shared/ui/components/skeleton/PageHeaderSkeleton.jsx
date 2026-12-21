import { memo } from "react";
import Skeleton from "./Skeleton";

const PageHeaderSkeleton = ({
  showAction = false,
  showViewToggle = false,
}) => {
  return (
    <div className="h-20 flex justify-between gap-5 px-1 items-center sm:px-[clamp(4px,1vw,8px)]">
      {/* Heading + Subtitle */}
      <div className="min-w-0 space-y-3.75">
        <h1>
          <Skeleton className="h-[clamp(1.6rem,3.2vw,2rem)] w-[clamp(110px,35vw,260px)] rounded-md" />
        </h1>

        <div className="text-sm w-[60vw] sm:text-base text-(--text-secondary)">
          <Skeleton className="h-[1em] w-full max-w-[320px] rounded-md" />
        </div>
      </div>

      {/* Actions */}
      {(showAction || showViewToggle) && (
        <div className="flex shrink-0 items-center gap-[clamp(4px,1.5vw,12px)]">
          {/* List / Board Toggle */}
          {showViewToggle && (
            <div className="flex items-center rounded-xl border border-(--border-color) bg-(--bg-surface) p-1">
              {/* List Button */}
              <div className="flex h-10 items-center justify-center gap-[clamp(4px,1vw,8px)] rounded-lg px-[clamp(6px,1vw,16px)]">
                <Skeleton className="size-[clamp(14px,1.2vw,19px)] shrink-0 rounded-sm" />
                <Skeleton className="h-[1em] w-[clamp(20px,2vw,24px)] rounded-sm" />
              </div>

              {/* Board Button */}
              <div className="flex h-10.5 items-center justify-center gap-[clamp(4px,1vw,8px)] rounded-lg px-[clamp(6px,1vw,16px)]">
                <Skeleton className="size-[clamp(14px,1.2vw,19px)] shrink-0 rounded-sm" />
                <Skeleton className="h-4 w-[clamp(28px,2.5vw,36px)] rounded-sm" />
              </div>
            </div>
          )}

          {/* Action Button */}
          {showAction && (
            <div className="flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-(--border-color) bg-(--bg-surface) px-[clamp(8px,1.5vw,16px)]">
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