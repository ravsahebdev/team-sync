import { Building2, Users, UserRound } from "lucide-react";
import StatsGrid from "../../../../../../shared/ui/components/cards/StatsGrid";
import StatsCard from "../../../../../../shared/ui/components/cards/StatsCard";
 

const DepartmentStats = ({ departments = [] }) => {
  const totalDepartments = departments.length;

  const assignedEmployees = departments.reduce(
    (total, department) => total + (department.employees?.length || 0),
    0,
  );

  const assignedManagers = new Set(
    departments.map((department) => department.manager?._id).filter(Boolean),
  ).size;

  const cards = [
    {
      title: "Total Departments",
      value: totalDepartments,
      icon: Building2,
      color: "text-(--tertiary)",
      bg: "bg-(--tertiary)/10",
    },
    {
      title: "Assigned Employees",
      value: assignedEmployees,
      icon: Users,
      color: "text-(--success)",
      bg: "bg-(--success)/10",
    },
    {
      title: "Department Managers",
      value: assignedManagers,
      icon: UserRound,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
    },
  ];

  return (
    <StatsGrid coloumns={3} gap={6}>
      {cards.map((card) => (
        <StatsCard key={card.title} {...card} />
      ))}
    </StatsGrid>
  );
};

export default DepartmentStats;
