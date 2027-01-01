import { memo } from "react";
import PageHeaderSkeleton from "../../../../../../shared/ui/components/skeleton/PageHeaderSkeleton";
import PaginationSkeleton from "../../../../../../shared/ui/components/skeleton/PaginationSkeleton";
import OverallProgressSkeleton from "./OverallProgressSkeleton";
import ToolbarSkeleton from "../../../../../../shared/ui/components/skeleton/ToolbarSkeleton";
import TaskTableSkeleton from "./TaskTableSkeleton";
import StatsGridSkeleton from "../../../../../../shared/ui/components/skeleton/StatsGridSkeleton";

const TaskSkeleton = ({ rows = 5 }) => {
  return (
    <div className="flex flex-col gap-4 sm:gap-5.5">
      {/* Page Heading */}
      <PageHeaderSkeleton showAction showViewToggle className="sm:gap-6.25 h-33.5 sm:h-36 md:h-20" />

      {/* Task Statistics */}
      <StatsGridSkeleton showExtraInfo extraInfoFromIndex={1} />

      {/* Overall Progress */}
      <OverallProgressSkeleton />

      {/* List Content Container */}
      <div className="overflow-hidden rounded-md border border-(--table-border)">
        <ToolbarSkeleton />
        <TaskTableSkeleton rows={rows} />
        <PaginationSkeleton />
      </div>
    </div>
  );
};

export default memo(TaskSkeleton);
