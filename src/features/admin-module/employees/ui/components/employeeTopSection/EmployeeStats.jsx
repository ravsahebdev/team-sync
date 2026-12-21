import { memo } from "react";
import { Users, UserCheck, Building2, UserRoundX } from "lucide-react";
import StatsGrid from "../../../../../../shared/ui/components/cards/StatsGrid";
import StatsCard from "../../../../../../shared/ui/components/cards/StatsCard";


const EmployeeStats = ({
  totalEmployees,
  activeEmployees,
  inActiveEmployees,
  getDepartmentsData,
}) => {
  const cards = [
    {
      title: "Total Employees",
      value: totalEmployees ?? "--",
      icon: Users,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      title: "Active Employees",
      value: activeEmployees ?? "--",
      icon: UserCheck,
      color: "text-green-500",
      bg: "bg-green-500/10",
    },
    {
      title: "Departments",
      value: getDepartmentsData ?? "--",
      icon: Building2,
      color: "text-orange-500",
      bg: "bg-orange-500/10",
    },
    {
      title: "Inactive Employees",
      value: inActiveEmployees ?? "--",
      icon: UserRoundX,
      color: "text-red-500",
      bg: "bg-red-500/10",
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

export default memo(EmployeeStats);
