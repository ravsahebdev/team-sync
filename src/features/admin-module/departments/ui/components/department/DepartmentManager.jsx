import { ChevronDown, UserRound } from "lucide-react";

const DepartmentManager = ({
  employees = [],
  formData,
  setFormData,
  selectedManager,
}) => {
  const inputClass =
    "w-full rounded-xl border border-(--border-color) bg-(--bg-main) px-4 py-3 text-sm text-(--text-primary) outline-none transition focus:border-(--tertiary) focus:ring-2 focus:ring-(--tertiary)/20";

  const getInitials = (name = "") =>
    name
      .split(" ")
      .filter(Boolean)
      .map((word) => word[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

  return (
    <section>
      <div className="mb-5 flex items-center gap-2">
        <UserRound size={18} className="text-(--tertiary)" />
        <h3 className="font-semibold text-(--text-primary)">
          Department Leadership
        </h3>
      </div>

      <label className="mb-2 block text-sm font-medium text-(--text-secondary)">
        Select Manager <span className="text-(--danger)">*</span>
      </label>

      <div className="relative">
        <select
          required
          value={formData.manager}
          onChange={(e) =>
            setFormData((prev) => ({
              ...prev,
              manager: e.target.value,
            }))
          }
          className={`${inputClass} appearance-none pr-10`}
        >
          <option value="">Choose a manager</option>

          {employees.map((employee) => (
            <option key={employee._id} value={employee._id}>
              {employee.name}
            </option>
          ))}
        </select>

        <ChevronDown
          size={18}
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-(--text-muted)"
        />
      </div>

      {selectedManager && (
        <div className="mt-3 flex items-center gap-3 rounded-xl border border-(--border-color) bg-(--bg-main) p-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-(--tertiary)/10 font-semibold text-(--tertiary)">
            {getInitials(selectedManager.name)}
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-(--text-primary)">
              {selectedManager.name}
            </p>
            <p className="truncate text-xs text-(--text-muted)">
              {selectedManager.email}
            </p>
          </div>

          <span className="rounded-full bg-(--success)/10 px-3 py-1 text-xs font-medium text-(--success)">
            Manager
          </span>
        </div>
      )}
    </section>
  );
};

export default DepartmentManager;
