import { memo } from "react";
import { Users, ListTodo, CheckCircle2, Clock3 } from "lucide-react";

import StatsCard from "../../../../shared/ui/components/StatsCard";

const DashboardStats = ({
  totalEmployees,
  totalTasks,
  completedTask,
  pendingTask,
}) => {
  const cards = [
    {
      title: "Total Employees",
      value: totalEmployees ?? "--",
      icon: Users,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
    },
    {
      title: "Total Tasks",
      value: totalTasks ?? "--",
      icon: ListTodo,
      color: "text-violet-400",
      bg: "bg-violet-500/10",
    },
    {
      title: "Completed Tasks",
      value: completedTask ?? "--",
      icon: CheckCircle2,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    {
      title: "Pending Tasks",
      value: pendingTask ?? "--",
      icon: Clock3,
      color: "text-amber-400",
      bg: "bg-amber-500/10",
    },
  ];

  return (
    <div className="grid gap-4 grid-cols-4 w-full px-1">
      {cards.map((card) => (
        <StatsCard key={card.title} {...card} />
      ))}
    </div>
  );
};

export default memo(DashboardStats);
