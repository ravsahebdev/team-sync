import { memo } from "react";
import StatsCardSkeleton from "../../../../../../shared/ui/components/skeleton/StatsCardSkeleton";
import StatsGrid from "../../../../../../shared/ui/components/StatsGrid";
import TaskTableSkeleton from "./TaskTableSkeleton";
import OverallProgressSkeleton from "./OverallProgressSkeleton";
import TaskToolbarSkeleton from "./TaskToolbarSkeleton";
import PageHeaderSkeleton from "../../../../../../shared/ui/components/skeleton/PageHeaderSkeleton";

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
        <TaskToolbarSkeleton />
        <TaskTableSkeleton />
      </div>
    </div>
  );
};

export default memo(TaskSkeleton);
