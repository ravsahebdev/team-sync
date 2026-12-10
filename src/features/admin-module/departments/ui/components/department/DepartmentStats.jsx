import { Building2, Users, UserRound } from "lucide-react";

const DepartmentStats = ({ departments = [] }) => {
  const totalDepartments = departments.length;

  const assignedEmployees = departments.reduce(
    (total, department) => total + (department.employees?.length || 0),
    0,
  );

  const assignedManagers = new Set(
    departments.map((department) => department.manager?._id).filter(Boolean),
  ).size;

  const stats = [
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
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="group flex items-center gap-4 rounded-2xl border border-(--border-color) bg-(--bg-surface) p-4.5 pl-5 shadow-(--shadow-md) transition duration-200 hover:-translate-y-1 hover:border-(--tertiary)/50"
          >
            <div
              className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${stat.bg} ${stat.color}`}
            >
              <Icon size={22} />
            </div>

            <div className="min-w-0">
              <p className="text-sm text-(--text-muted)">{stat.title}</p>

              <h2 className="mt-1 text-2xl font-bold tabular-nums text-(--text-primary)">
                {stat.value.toString().padStart(2, "0")}
              </h2>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default DepartmentStats;
