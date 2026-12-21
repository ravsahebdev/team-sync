import { memo } from "react";
import PageHeaderSkeleton from "../../../../../../shared/ui/components/skeleton/PageHeaderSkeleton";
import StatsCardSkeleton from "../../../../../../shared/ui/components/skeleton/StatsCardSkeleton";
 
import EmployeeTableSkeleton from "./EmployeeTableSkeleton";
import PaginationSkeleton from "../../../../../../shared/ui/components/skeleton/PaginationSkeleton";
import ToolbarSkeleton from "../../../../tasks/ui/components/taskSkeleton/ToolbarSkeleton";
import StatsGrid from "../../../../../../shared/ui/components/cards/StatsGrid";

const EmployeeSkeleton = () => {
  return (
    <div className="flex flex-col gap-5.5">
      {/* Header and Stats */}
      <div className="flex flex-col gap-5.5 px-1">
        <PageHeaderSkeleton showAction />

        {
          <StatsGrid>
            {Array.from({ length: 4 }).map((_, index) => (
              <StatsCardSkeleton key={index} />
            ))}
          </StatsGrid>
        }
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
