import { memo } from "react";
import Skeleton from "../../../../../../shared/ui/components/skeleton/Skeleton";

const ToolbarSkeleton = () => {
  return (
    <div className="flex flex-col gap-4 p-6">
      {/* Search Input */}
      <Skeleton className="h-11 w-full max-w-md rounded-lg" />

      {/* Filters + Reset */}
      <div className="flex flex-wrap items-center gap-3">
        <Skeleton className="h-10.5 w-[clamp(115px,14vw,144px)] rounded-lg" />
        <Skeleton className="h-10.5 w-[clamp(115px,14vw,144px)] rounded-lg" />
        <Skeleton className="h-10.5 w-[clamp(125px,16vw,160px)] rounded-lg" />
      </div>
    </div>
  );
};

export default memo(ToolbarSkeleton);
