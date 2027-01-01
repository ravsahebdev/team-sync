import { memo } from "react";
import Skeleton from "../../../../../../shared/ui/components/skeleton/Skeleton";

const EmployeePaginationSkeleton = () => {
  return (
    <div className="px-3 sm:px-5 py-4 flex justify-between items-center gap-2 border-t border-(--table-border) bg-(--table-header-bg)">
      {/* Showing Count */}
      <div className="min-w-0 text-sm sm:text-base">
        <Skeleton className="inline-block h-[1em] w-[clamp(130px,36vw,220px)] max-w-full align-middle rounded-md" />
      </div>

      {/* Pagination Controls */}
      <div className="flex shrink-0 items-center gap-2">
        {/* Previous */}
        <Skeleton className="w-9.5 h-9.5 sm:w-11 sm:h-11 shrink-0 rounded-xl" />

        {/* Page Numbers */}
        <Skeleton className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-lg" />
        <Skeleton className="hidden sm:block w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-lg" />
        <Skeleton className="hidden md:block w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-lg" />

        {/* Next */}
        <Skeleton className="w-9.5 h-9.5 sm:w-11 sm:h-11 shrink-0 rounded-xl" />
      </div>
    </div>
  );
};

export default memo(EmployeePaginationSkeleton);
