import { memo } from "react";
import Skeleton from "../../../../../../shared/ui/components/skeleton/Skeleton";

const EmployeeToolbarSkeleton = () => {
  const filterWidths = ["w-16", "w-28", "w-18"];

  return (
    <div className="flex flex-col gap-4 p-3 sm:p-5 md:p-6">
      {/* Search Input (variant="gray") */}
      <div className="flex items-center gap-4 border border-(--border-color) bg-(--bg-surface) px-3 py-2 w-[min(100%,420px)] md:w-100 rounded-sm">
        <Skeleton className="size-5 shrink-0 rounded-sm" />
        <div className="flex-1 text-base">
          <Skeleton className="inline-block h-[1em] w-[clamp(110px,35%,165px)] align-middle rounded-sm" />
        </div>
      </div>

      {/* Filters + Export CSV */}
      <div className="flex flex-wrap items-center gap-3">
        {filterWidths.map((width, index) => (
          <div
            key={index}
            className="flex items-center justify-between gap-3 min-w-36 rounded-lg border border-(--border-color) bg-(--bg-surface) px-3 py-[.65rem]"
          >
            <div className="text-base">
              <Skeleton
                className={`inline-block h-[1em] ${width} align-middle rounded-sm`}
              />
            </div>
            <Skeleton className="size-4 shrink-0 rounded-sm" />
          </div>
        ))}

        {/* Export CSV Button (.csv-export-button: padding 11px 17px, gap 8px, radius 12px) */}
        <div className="flex items-center gap-2 rounded-xl border border-(--border-color) bg-(--bg-surface) px-[17px] py-[11px]">
          <Skeleton className="size-[17px] shrink-0 rounded-sm" />
          <div className="text-base">
            <Skeleton className="inline-block h-[1em] w-[82px] align-middle rounded-sm" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(EmployeeToolbarSkeleton);
