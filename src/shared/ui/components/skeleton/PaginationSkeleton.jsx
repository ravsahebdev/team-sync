import { memo } from "react";
import Skeleton from "./Skeleton";

const PaginationSkeleton = () => {
  return (
    <div className="flex items-center justify-between border-t border-(--table-border) bg-(--table-header-bg) px-5 py-4">
      {/* Showing Count */}
      <Skeleton className="h-4 w-44 rounded-md" />

      {/* Pagination Controls */}
      <div className="flex items-center gap-2">
        {/* Previous */}
        <Skeleton className="h-11 w-11 shrink-0 rounded-xl" />

        {/* Page Numbers */}
        <Skeleton className="h-10 w-10 shrink-0 rounded-lg" />
        <Skeleton className="h-10 w-10 shrink-0 rounded-lg" />
        <Skeleton className="h-10 w-10 shrink-0 rounded-lg" />
        <Skeleton className="h-10 w-10 shrink-0 rounded-lg" />
        <Skeleton className="h-10 w-10 shrink-0 rounded-lg" />

        {/* Next */}
        <Skeleton className="h-11 w-11 shrink-0 rounded-xl" />
      </div>
    </div>
  );
};

export default memo(PaginationSkeleton);
