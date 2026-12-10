import { Building2, UserRound, Users, Mail } from "lucide-react";

const DepartmentPreview = ({ formData, selectedManager }) => {
  const getInitials = (name = "") =>
    name
      .split(" ")
      .filter(Boolean)
      .map((word) => word[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

  return (
    <section className="overflow-hidden rounded-2xl border border-(--border-color) bg-(--bg-surface) shadow-(--shadow-md)">
      {/* Header */}
      <div className="border-b border-(--border-color) p-5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-(--text-primary)">
              Department Preview
            </h3>
            <p className="mt-1 text-sm text-(--text-muted)">
              Live preview of your department.
            </p>
          </div>

          <span className="rounded-full border border-(--tertiary)/30 bg-(--tertiary)/10 px-3 py-1 text-xs font-medium text-(--tertiary)">
            Preview
          </span>
        </div>
      </div>

      {/* Department Details */}
      <div className="p-5">
        <div className="flex size-14 items-center justify-center rounded-2xl border border-(--tertiary)/20 bg-(--tertiary)/10 text-(--tertiary)">
          <Building2 size={28} />
        </div>

        <h2 className="mt-4 break-words text-xl font-bold text-(--text-primary)">
          {formData.name.trim() || "Department Name"}
        </h2>

        <p className="mt-2 min-h-12 break-words text-sm leading-6 text-(--text-muted)">
          {formData.description.trim() ||
            "Your department description will appear here."}
        </p>

        {/* Stats */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-(--border-color) bg-(--bg-main) p-3">
            <Users size={18} className="text-(--tertiary)" />
            <p className="mt-3 text-xl font-bold tabular-nums text-(--text-primary)">
              {formData.employees.length.toString().padStart(2, "0")}
            </p>
            <p className="mt-1 text-xs text-(--text-muted)">Team Members</p>
          </div>

          <div className="rounded-xl border border-(--border-color) bg-(--bg-main) p-3">
            <UserRound size={18} className="text-(--tertiary)" />
            <p className="mt-3 text-sm font-semibold text-(--text-primary)">
              {selectedManager ? "Assigned" : "Pending"}
            </p>
            <p className="mt-1 text-xs text-(--text-muted)">Manager Status</p>
          </div>
        </div>

        {/* Manager Information */}
        <div className="mt-5">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-(--text-muted)">
            Department Manager
          </p>

          <div className="flex items-center gap-3 rounded-xl border border-(--border-color) bg-(--bg-main) p-3">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-(--tertiary)/10 text-sm font-semibold text-(--tertiary)">
              {selectedManager ? (
                getInitials(selectedManager.name)
              ) : (
                <UserRound size={19} />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-(--text-primary)">
                {selectedManager?.name || "Not assigned"}
              </p>

              <p className="mt-1 flex items-center gap-1.5 truncate text-xs text-(--text-muted)">
                <Mail size={12} />
                {selectedManager?.email || "Manager details will appear here"}
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-5 flex items-center gap-2 border-t border-(--border-color) pt-4 text-xs text-(--text-muted)">
          <span className="size-2 rounded-full bg-(--success)" />
          Department setup preview
        </div>
      </div>
    </section>
  );
};

export default DepartmentPreview;
