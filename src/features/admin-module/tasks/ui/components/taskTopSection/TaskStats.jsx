import { ClipboardList, Clock3, CircleCheck, Flame } from "lucide-react";
import { memo } from "react";

import StatsCard from "../../../../../../shared/ui/components/StatsCard";

const TaskStats = ({
  total,
  completed,
  inProgress,
  todo,
  highPriority,
  mediumPriority,
  lowPriority,
  completionPercentage,
}) => {
  const taskStats = [
    {
      title: "Total Tasks",
      value: total,
      icon: ClipboardList,
      color: "text-yellow-500",
      bg: "bg-yellow-500/10",
    },
    {
      title: "Pending",
      value: todo,
      extraInfo: `${inProgress} in progress`,
      icon: Clock3,
      color: "text-amber-500",
      bg: "bg-amber-500/10",
    },
    {
      title: "Completed",
      value: completed,
      extraInfo: `${completionPercentage}% done`,
      icon: CircleCheck,
      color: "text-green-500",
      bg: "bg-green-500/10",
    },
    {
      title: "High Priority",
      value: highPriority,
      extraInfo: (
        <>
          {mediumPriority} medium
          <br />
          {lowPriority} low
        </>
      ),
      icon: Flame,
      color: "text-red-500",
      bg: "bg-red-500/10",
    },
  ];

  return (
    <div className="grid grid-cols-4 px-1 gap-4  w-full">
      {taskStats.map((stat) => (
        <StatsCard key={stat.title} {...stat} />
      ))}
    </div>
  );
};

export default memo(TaskStats);
