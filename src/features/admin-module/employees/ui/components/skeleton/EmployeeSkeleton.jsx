import { memo } from "react";
import PageHeaderSkeleton from "../../../../../../shared/ui/components/skeleton/PageHeaderSkeleton";
import StatsCardSkeleton from "../../../../../../shared/ui/components/skeleton/StatsCardSkeleton";

import EmployeeTableSkeleton from "./EmployeeTableSkeleton";
import PaginationSkeleton from "../../../../../../shared/ui/components/skeleton/PaginationSkeleton";
import ToolbarSkeleton from "../../../../tasks/ui/components/taskSkeleton/ToolbarSkeleton";
import StatsGrid from "../../../../../../shared/ui/components/cards/StatsGrid";
import StatsGridSkeleton from "../../../../../../shared/ui/components/skeleton/StatsGridSkeleton";

const EmployeeSkeleton = () => {
  return (
    <div className="flex flex-col gap-4 sm:gap-5.5 sm:mt-3 lg:mt-[12.5px]">
      {/* Header and Stats */}
      <div className="flex flex-col gap-4 sm:gap-5.5">
        <PageHeaderSkeleton showAction />

        <StatsGridSkeleton />
      </div>

      {/* Employee Directory */}
      <div className="overflow-hidden rounded-md border border-(--table-border)">
        <ToolbarSkeleton />

        <EmployeeTableSkeleton />

        <PaginationSkeleton />
      </div>
    </div>
  );
};

export default memo(EmployeeSkeleton);
