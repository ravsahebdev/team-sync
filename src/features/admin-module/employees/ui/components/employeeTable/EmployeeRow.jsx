import { Building2, CalendarDays, Users } from "lucide-react";
import EmployeeProfile from "./EmployeeProfile";
import EmployeeAction from "./EmployeeAction";
import EmployeeStatus from "./EmployeeStatus";
import { memo } from "react";

const EmployeeRow = ({ employee, deleteEmployee, isDeleting }) => {
  let { _id, status, role, department, createdAt } = employee;

  const colors = [
    "bg-purple-200",
    "bg-blue-200",
    "bg-green-200",
    "bg-pink-200",
    "bg-orange-200",
    "bg-yellow-200",
    "bg-red-200",
    "bg-indigo-200",
    "bg-cyan-200",
    "bg-teal-200",
    "bg-emerald-200",
    "bg-lime-200",
    "bg-amber-200",
    "bg-rose-200",
    "bg-fuchsia-200",
    "bg-violet-200",
    "bg-sky-200",
    "bg-slate-200",
    "bg-stone-200",
    "bg-zinc-200",
  ];

  const numberID = Array.from(_id, (ch) => ch.charCodeAt(0)).reduce(
    (acc, curr) => acc * 31 + curr,
    0,
  );

  const randomColor = colors[Math.abs(numberID) % colors.length];

  return (
    <tr className="hover:bg-(--row-hover-bg) transition-colors duration-200">
      {/* Profile */}
      <EmployeeProfile employee={employee} randomColor={randomColor} />

      {/* Status */}
      <EmployeeStatus status={status} />

      {/* Role */}
      <td className="border-b border-(--row-border)">
        <div className="flex gap-2 items-center justify-center">
          <Users size={20} /> {role}
        </div>
      </td>

      {/* Department */}
      <td className="border-b border-(--row-border)">
        <div className="flex gap-2 items-center justify-center">
          <Building2 size={20} /> {department}
        </div>
      </td>

      {/* Join Date */}
      <td className="border-b border-(--row-border) text-center">
        <div className="flex items-center justify-center gap-1.5">
          <CalendarDays className="mt-0.5" size={16} />{" "}
          {new Date(createdAt).toLocaleDateString("en-IN")}
        </div>
      </td>

      {/* Action */}
      <EmployeeAction
        employee={employee}
        deleteEmployee={deleteEmployee}
        isDeleting={isDeleting}
      />
    </tr>
  );
};

export default memo(EmployeeRow);
