import { Check, Search, Users, X } from "lucide-react";

const DepartmentEmployees = ({
  employees = [],
  filteredEmployees = [],
  formData,
  search,
  setSearch,
  handleEmployeeToggle,
}) => {
  const inputClass =
    "w-full rounded-xl border border-(--border-color) bg-(--bg-main) px-4 py-3 text-sm text-(--text-primary) placeholder:text-(--text-muted) outline-none transition focus:border-(--tertiary) focus:ring-2 focus:ring-(--tertiary)/20";

  const getInitials = (name = "") =>
    name
      .split(" ")
      .filter(Boolean)
      .map((word) => word[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

  const selectedEmployees = employees.filter((employee) =>
    formData.employees.includes(employee._id),
  );

  return (
    <section>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Users size={18} className="text-(--tertiary)" />
          <h3 className="font-semibold text-(--text-primary)">Team Members</h3>
        </div>

        <span className="rounded-full bg-(--tertiary)/10 px-3 py-1 text-xs font-semibold text-(--tertiary)">
          {formData.employees.length} selected
        </span>
      </div>

      <p className="mb-4 text-sm text-(--text-muted)">
        Select employees who will be part of this department.
      </p>

      <div className="relative mb-4">
        <Search
          size={18}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-(--text-muted)"
        />

        <input
          type="search"
          placeholder="Search employees by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={`${inputClass} pl-11`}
        />
      </div>

      <div className="max-h-96 space-y-2 overflow-y-auto pr-1">
        {filteredEmployees.map((employee) => {
          const selected = formData.employees.includes(employee._id);

          return (
            <label
              key={employee._id}
              className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 transition ${
                selected
                  ? "border-(--tertiary) bg-(--tertiary)/10"
                  : "border-(--border-color) hover:bg-(--bg-hover)"
              }`}
            >
              <input
                type="checkbox"
                checked={selected}
                onChange={() => handleEmployeeToggle(employee._id)}
                className="size-4 accent-(--tertiary)"
              />

              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-(--bg-card) text-xs font-semibold text-(--text-secondary)">
                {getInitials(employee.name)}
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-(--text-primary)">
                  {employee.name}
                </p>
                <p className="truncate text-xs text-(--text-muted)">
                  {employee.email}
                </p>
              </div>

              {selected && <Check size={17} className="text-(--tertiary)" />}
            </label>
          );
        })}

        {filteredEmployees.length === 0 && (
          <div className="py-8 text-center text-sm text-(--text-muted)">
            No employees found.
          </div>
        )}
      </div>

      {selectedEmployees.length > 0 && (
        <div className="mt-5">
          <p className="mb-3 text-xs font-semibold tracking-wider text-(--text-muted)">
            SELECTED EMPLOYEES
          </p>

          <div className="flex flex-wrap gap-2">
            {selectedEmployees.map((employee) => (
              <span
                key={employee._id}
                className="flex items-center gap-2 rounded-lg border border-(--border-color) bg-(--bg-main) px-3 py-2 text-xs text-(--text-secondary)"
              >
                {employee.name}

                <button
                  type="button"
                  onClick={() => handleEmployeeToggle(employee._id)}
                  className="text-(--text-muted) transition hover:text-(--danger)"
                >
                  <X size={14} />
                </button>
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default DepartmentEmployees;
