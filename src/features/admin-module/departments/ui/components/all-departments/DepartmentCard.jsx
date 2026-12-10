import {
  Building2,
  CalendarDays,
  MoreHorizontal,
  Users,
  UserRound,
  Pencil,
  Trash2,
  Eye,
} from "lucide-react";

const DepartmentCard = ({ department, onView, onEdit, onDelete }) => {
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
    <article className="group rounded-xl border border-(--border-color) bg-(--bg-surface) p-5 transition duration-200 hover:-translate-y-0.5 hover:border-(--tertiary) hover:shadow-lg">
      <div className="flex items-start justify-between">
        <div className="flex size-12 items-center justify-center rounded-xl border border-(--border-color) bg-(--bg-hover) text-(--tertiary)">
          <Building2 size={23} />
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onView?.(department)}
            title="View Department"
            className="rounded-lg p-2 text-(--text-muted) transition hover:bg-(--bg-hover) hover:text-(--text-primary)"
          >
            <Eye size={17} />
          </button>

          <button
            type="button"
            onClick={() => onEdit?.(department)}
            title="Edit Department"
            className="rounded-lg p-2 text-(--text-muted) transition hover:bg-(--bg-hover) hover:text-(--tertiary)"
          >
            <Pencil size={16} />
          </button>

          <button
            type="button"
            onClick={() => onDelete?.(department)}
            title="Delete Department"
            className="rounded-lg p-2 text-(--text-muted) transition hover:bg-red-500/10 hover:text-red-500"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className="mt-4">
        <h3 className="text-lg font-semibold text-(--text-primary)">
          {department.name || "Unnamed Department"}
        </h3>

        <p className="mt-1 line-clamp-2 min-h-10 text-sm leading-5 text-(--text-secondary)">
          {department.description || "No description available."}
        </p>
      </div>

      <div className="my-5 border-t border-(--border-color)" />

      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-(--bg-hover) text-xs font-semibold text-(--tertiary)">
            {manager?.name ? initials(manager.name) : <UserRound size={16} />}
          </div>

          <div className="min-w-0">
            <p className="text-xs text-(--text-muted)">Department Manager</p>
            <p className="truncate text-sm font-medium text-(--text-primary)">
              {manager?.name || "Not assigned"}
            </p>
          </div>
        </div>

        <div className="shrink-0 text-right">
          <div className="flex items-center justify-end gap-1.5 text-(--tertiary)">
            <Users size={17} />
            <span className="text-base font-semibold text-(--text-primary)">
              {employees.length}
            </span>
          </div>
          <p className="text-xs text-(--text-muted)">Members</p>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-(--border-color) pt-4">
        <div className="flex items-center gap-1.5 text-xs text-(--text-muted)">
          <CalendarDays size={14} />
          {department.createdAt
            ? new Date(department.createdAt).toLocaleDateString()
            : "Date unavailable"}
        </div>

        <button
          type="button"
          onClick={() => onView?.(department)}
          className="flex items-center gap-1 text-xs font-semibold text-(--tertiary) transition hover:opacity-75"
        >
          View Details
          <MoreHorizontal size={15} />
        </button>
      </div>
    </article>
  );
};

export default DepartmentCard;
