import {
  Building2,
  CalendarDays,
  Users,
  UserRound,
  Pencil,
  Trash2,
  Eye,
} from "lucide-react";

const DepartmentCard = ({ department, onView, onEdit, onDelete }) => {
  const departmentName = department.name || "Unnamed Department";
  const manager = department.manager;

  const employees = Array.isArray(department.employees)
    ? department.employees
    : [];

  const initials = (name = "") =>
    name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  return (
    <article className="group rounded-xl border border-(--border-color) bg-(--bg-surface) py-4 transition-all duration-200 hover:border-(--tertiary) hover:shadow-lg">
      {/* Header */}
      <div className="flex items-start justify-between px-8">
        <div className="flex size-12 items-center justify-center rounded-xl bg-(--bg-hover)/75 text-(--tertiary)">
          <Building2 size={24} aria-hidden="true" />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => onView?.(department)}
            title="View Department"
            aria-label={`View ${departmentName} department`}
            className="rounded-lg p-1.5 text-(--text-muted) transition-colors hover:text-(--tertiary)"
          >
            <Eye size={18} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onEdit?.(department)}
            title="Edit Department"
            aria-label={`Edit ${departmentName} department`}
            className="rounded-lg p-1.5 text-(--text-muted) transition-colors hover:text-(--tertiary)"
          >
            <Pencil size={17} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onDelete?.(department)}
            title="Delete Department"
            aria-label={`Delete ${departmentName} department`}
            className="rounded-lg p-1.5 text-(--text-muted) transition-colors hover:bg-red-500/10 hover:text-red-500"
          >
            <Trash2 size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Department Details */}
      <div className="mt-4 px-8">
        <h3 className="text-lg font-semibold text-(--text-primary)">
          {department.name || "Unnamed Department"}
        </h3>

        <p className="mt-1 line-clamp-2 min-h-10 text-sm leading-5 text-(--text-secondary)">
          {department.description || "No description available."}
        </p>
      </div>

      {/* Divider */}
      <div className="my-3 border-t border-(--border-color)" />

      {/* Manager and Members */}
      <div className="flex items-center justify-between gap-3 px-8">
        {/* Manager */}
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-(--bg-hover) text-sm font-semibold text-(--tertiary)">
            {manager?.name ? initials(manager.name) : <UserRound size={17} />}
          </div>

          <div className="min-w-0">
            <p className="text-xs text-(--text-secondary)">
              Department Manager
            </p>

            <p className="mt-1 truncate text-sm font-semibold text-(--text-primary)">
              {manager?.name || "Not assigned"}
            </p>
          </div>
        </div>

        {/* Members */}
        <div className="shrink-0 text-right">
          <div className="flex items-center justify-end gap-2 text-(--tertiary)">
            <Users size={19} />

            <span className="text-lg font-semibold text-(--text-primary)">
              {employees.length}
            </span>
          </div>

          <p className="mt-0.5 text-xs text-(--text-secondary)">Members</p>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-4 flex items-center justify-between gap-3 border-t border-(--border-color) pt-4 px-8">
        <div className="flex items-center gap-1.5 text-(--text-secondary)">
          <CalendarDays size={15} />

          <span className="text-xs">
            {department.createdAt
              ? new Date(department.createdAt).toLocaleDateString("en-GB")
              : "Date unavailable"}
          </span>
        </div>
      </div>
    </article>
  );
};

export default DepartmentCard;
