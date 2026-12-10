import { ClipboardList, Clock3, CircleCheck, Flame } from "lucide-react";

import StatsCard from "../../../../../shared/ui/components/StatsCard";

const taskStats = [
  {
    title: "Total Tasks",
    value: 1,
    icon: ClipboardList,
    color: "text-yellow-500",
    bg: "bg-yellow-500/10",
  },
  {
    title: "Pending",
    value: 1,
    extraInfo: "0 in progress",
    icon: Clock3,
    color: "text-amber-500",
    bg: "bg-amber-500/10",
  },
  {
    title: "Completed",
    value: 0,
    extraInfo: "0% done",
    icon: CircleCheck,
    color: "text-green-500",
    bg: "bg-green-500/10",
  },
  {
    title: "High Priority",
    value: 1,
    extraInfo: (
      <>
        0 medium
        <br />0 low
      </>
    ),
    icon: Flame,
    color: "text-red-500",
    bg: "bg-red-500/10",
  },
];

const TaskStats = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
      {taskStats.map((stat) => (
        <StatsCard key={stat.title} {...stat} />
      ))}
    </div>
  );
};

export default TaskStats;
