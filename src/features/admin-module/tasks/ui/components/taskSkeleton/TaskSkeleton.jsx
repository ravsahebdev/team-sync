import { memo } from "react";
import StatsCardSkeleton from "../../../../../../shared/ui/components/skeleton/StatsCardSkeleton";
import StatsGrid from "../../../../../../shared/ui/components/cards/StatsGrid";
 
import TaskTableSkeleton from "./TaskTableSkeleton";
import OverallProgressSkeleton from "./OverallProgressSkeleton";
import PageHeaderSkeleton from "../../../../../../shared/ui/components/skeleton/PageHeaderSkeleton";
import PaginationSkeleton from "../../../../../../shared/ui/components/skeleton/PaginationSkeleton";
import ToolbarSkeleton from "./ToolbarSkeleton";

const TaskSkeleton = () => {
  return (
    <div className="flex flex-col gap-5.5">
      <PageHeaderSkeleton showAction showViewToggle />
      {
        <StatsGrid>
          {Array.from({ length: 4 }).map((_, index) => (
            <StatsCardSkeleton key={index} />
          ))}
        </StatsGrid>
      }

      <OverallProgressSkeleton />

      <div className="overflow-hidden rounded-md border border-(--table-border)">
        <ToolbarSkeleton />
        <TaskTableSkeleton />
        <PaginationSkeleton />
      </div>
    </div>
  );
};

export default memo(TaskSkeleton);
