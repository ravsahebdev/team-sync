import { memo } from "react";
import StatsGridSkeleton from "../../../../../../shared/ui/components/skeleton/StatsGridSkeleton";
import EmployeeHeaderSkeleton from "./EmployeeHeaderSkeleton";
import EmployeeToolbarSkeleton from "./EmployeeToolbarSkeleton";
import EmployeeTableSkeleton from "./EmployeeTableSkeleton";
import EmployeePaginationSkeleton from "./EmployeePaginationSkeleton";

const EmployeeSkeleton = () => {
  return (
    <div className="flex flex-col gap-4 sm:gap-5.5" aria-busy="true">
      <span className="sr-only" role="status">
        Loading employees…
      </span>

      {/* Header and Stats */}
      <div className="flex flex-col gap-4 sm:gap-5.5">
        <EmployeeHeaderSkeleton />

        <StatsGridSkeleton />
      </div>

      {/* Employee Directory */}
      <div className="overflow-hidden rounded-md border border-(--table-border)">
        <EmployeeToolbarSkeleton />

        <EmployeeTableSkeleton />

        <EmployeePaginationSkeleton />
      </div>
    </div>
  );
};

export default memo(EmployeeSkeleton);
