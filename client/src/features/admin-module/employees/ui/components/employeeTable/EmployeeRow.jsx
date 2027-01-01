import { Building2, CalendarDays, Users } from "lucide-react";
import EmployeeProfile from "./EmployeeProfile";
import EmployeeAction from "./EmployeeAction";
import EmployeeStatus from "./EmployeeStatus";
import { memo } from "react";

const AVATAR_COLORS = [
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

const getAvatarColor = (id) => {
  const hash = Array.from(String(id ?? ""), (ch) => ch.charCodeAt(0)).reduce(
    (acc, curr) => acc * 31 + curr,
    0,
  );
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
};

const EmployeeRow = ({
  employee,
  variant = "table",
  deleteEmployee,
  isDeleting,
}) => {
  const { _id, status, role, department, createdAt } = employee;
  const avatarColor = getAvatarColor(_id);

  if (variant === "responsive") {
    return (
      <div className="flex min-w-0 flex-col gap-3 sm:gap-[clamp(16px,2.8vw,22px)] rounded-xl border border-(--row-border) bg-(--bg-surface) py-4 px-[clamp(16px,4.5vw,30px)] sm:px-[clamp(20px,4vw,30px)] sm:py-5">
        {/* Top Row: Profile + Status & Action */}
        <div className="flex min-w-0 items-center justify-between gap-2">
          <EmployeeProfile
            employee={employee}
            avatarColor={avatarColor}
            asCell={false}
            compact
          />

          <div className="flex shrink-0 items-center gap-1.5">
            <EmployeeStatus status={status} asCell={false} compact />
            <EmployeeAction
              employee={employee}
              deleteEmployee={deleteEmployee}
              isDeleting={isDeleting}
              asCell={false}
            />
          </div>
        </div>

        {/* Bottom Row: Role, Department & Join Date */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-(--row-border) text-xs text-(--text-secondary)">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-(--text-primary)">
              <Users size={15} className="text-(--text-secondary)" />
              {role}
            </span>

            <span className="inline-flex items-center gap-1.5 text-(--text-primary)">
              <Building2 size={15} className="text-(--text-secondary)" />
              {department}
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 text-(--text-primary) tabular-nums">
            <CalendarDays size={15} className="text-(--text-secondary)" />
            {new Date(createdAt).toLocaleDateString("en-IN")}
          </span>
        </div>
      </div>
    );
  }

  return (
    <tr className="hover:bg-(--row-hover-bg) transition-colors duration-200">
      {/* Profile */}
      <EmployeeProfile employee={employee} avatarColor={avatarColor} />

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
          <Building2 size={20} className="md:hidden lg:block" /> {department}
        </div>
      </td>

      {/* Join Date */}
      <td className="border-b border-(--row-border) text-center">
        <div className="flex items-center justify-center gap-1.5">
          <CalendarDays className="mt-0.5 md:hidden lg:block" size={16} />{" "}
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
