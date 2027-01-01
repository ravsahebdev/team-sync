import { memo } from "react";
import { Users, ListTodo, CheckCircle2, Clock3 } from "lucide-react";
import StatsGrid from "../../../../shared/ui/components/cards/StatsGrid";
import StatsCard from "../../../../shared/ui/components/cards/StatsCard";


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
    <StatsGrid>
      {cards.map((card) => (
        <StatsCard key={card.title} {...card} />
      ))}
    </StatsGrid>
  );
};

export default memo(DashboardStats);
