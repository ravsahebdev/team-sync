import { memo } from "react";
import Skeleton from "../../../../../../shared/ui/components/skeleton/Skeleton";

const OverallProgressSkeleton = () => {
  return (
    <div className="rounded-xl border border-(--border-color) bg-(--bg-surface) py-5.75 p-5">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <Skeleton className="h-[1.5rem] w-[clamp(120px,18vw,148px)] rounded-md" />
        <Skeleton className="h-[1.25rem] w-[clamp(130px,22vw,168px)] rounded-md" />
      </div>

      {/* Progress Bar */}
      <Skeleton className="mt-4 h-2 w-full rounded-full" />

      {/* Status Legend */}
      <div className="mt-5 flex flex-wrap items-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <Skeleton className="h-3 w-3 shrink-0 rounded-full" />
          <Skeleton className="h-[1em] w-24 rounded-md" />
        </div>

        <div className="flex items-center gap-2">
          <Skeleton className="h-3 w-3 shrink-0 rounded-full" />
          <Skeleton className="h-[1em] w-26 rounded-md" />
        </div>

        <div className="flex items-center gap-2">
          <Skeleton className="h-3 w-3 shrink-0 rounded-full" />
          <Skeleton className="h-[1em] w-16 rounded-md" />
        </div>
      </div>
    </div>
  );
};

export default memo(OverallProgressSkeleton);
