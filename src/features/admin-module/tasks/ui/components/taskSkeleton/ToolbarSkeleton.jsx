import { memo } from "react";
import Skeleton from "../../../../../../shared/ui/components/skeleton/Skeleton";

const ToolbarSkeleton = () => {
  return (
    <div className="flex flex-col gap-4 p-6">
      {/* Search Input */}
      <Skeleton className="h-11 w-full max-w-md rounded-lg" />

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <Skeleton className="h-11 w-36 rounded-lg" />

        <Skeleton className="h-11 w-36 rounded-lg" />

        <Skeleton className="h-11 w-40 rounded-lg" />

      </div>
    </div>
  );
};

export default memo(ToolbarSkeleton);
