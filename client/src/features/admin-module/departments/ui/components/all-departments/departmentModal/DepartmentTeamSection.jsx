import { Users } from "lucide-react";
import { getInitials } from "../../../../../../../shared/utils/getInitials";

const DepartmentTeamSection = ({ department }) => {
  const { manager, employees = [] } = department;

  return (
    <div className="flex flex-col gap-5">
      {/* Department Manager */}
      <section className="flex flex-col gap-3">
        <h3
          className="text-xs font-semibold uppercase tracking-wider"
          style={{ color: "var(--text-muted)" }}
        >
          Department Manager
        </h3>

        {manager ? (
          <div
            className="flex items-center justify-between gap-3 rounded-xl border px-4 py-3"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--modal-accent-soft)",
            }}
          >
            <div className="flex min-w-0 items-center gap-3">
              <div
                className="flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold"
                style={{
                  backgroundColor: "var(--modal-accent-soft)",
                  color: "var(--modal-accent)",
                }}
              >
                {getInitials(manager.name, { maxInitials: 1, fallback: "?" })}
              </div>

              <div className="min-w-0">
                <p
                  className="truncate text-sm font-semibold"
                  style={{ color: "var(--text-primary)" }}
                >
                  {manager.name}
                </p>

                <p
                  className="truncate text-xs"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {manager.email}
                </p>
              </div>
            </div>

            <span
              className="shrink-0 rounded-full px-3 py-1 text-xs font-semibold"
              style={{
                backgroundColor: "var(--modal-accent-soft)",
                color: "var(--modal-accent)",
              }}
            >
              Manager
            </span>
          </div>
        ) : (
          <p
            className="rounded-xl border px-4 py-5 text-center text-sm"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-color)",
              color: "var(--text-muted)",
            }}
          >
            No manager assigned.
          </p>
        )}
      </section>

      {/* Department Employees */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <h3
            className="text-xs font-semibold uppercase tracking-wider"
            style={{ color: "var(--text-muted)" }}
          >
            Department Employees
          </h3>

          <span
            className="flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
            style={{
              backgroundColor: "var(--modal-accent-soft)",
              color: "var(--modal-accent)",
            }}
          >
            <Users size={14} />
            {employees.length} {employees.length === 1 ? "Member" : "Members"}
          </span>
        </div>

        <div
          className="overflow-hidden rounded-xl border"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-color)",
          }}
        >
          {employees.length === 0 ? (
            <div
              className="px-4 py-8 text-center text-sm"
              style={{ color: "var(--text-muted)" }}
            >
              No employees assigned to this department.
            </div>
          ) : (
            employees.map((employee) => {
              const isAdmin = employee.role?.toLowerCase() === "admin";

              return (
                <div
                  key={employee._id}
                  className="flex items-center justify-between gap-3 border-b px-4 py-3 last:border-b-0 transition-colors hover:bg-(--bg-hover)"
                  style={{ borderColor: "var(--border-color)" }}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className="flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold"
                      style={{
                        backgroundColor: "var(--modal-accent-soft)",
                        color: "var(--modal-accent)",
                      }}
                    >
                      {getInitials(employee.name, { maxInitials: 1, fallback: "?" })}
                    </div>

                    <div className="min-w-0">
                      <p
                        className="truncate text-sm font-semibold"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {employee.name}
                      </p>

                      <p
                        className="truncate text-xs"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {employee.email}
                      </p>
                    </div>
                  </div>

                  <span
                    className="shrink-0 rounded-full border px-3 py-1 text-xs font-semibold capitalize"
                    style={{
                      backgroundColor: isAdmin
                        ? "var(--modal-accent-soft)"
                        : "var(--bg-surface)",
                      borderColor: "var(--border-color)",
                      color: isAdmin
                        ? "var(--modal-accent)"
                        : "var(--text-secondary)",
                    }}
                  >
                    {employee.role}
                  </span>
                </div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
};

export default DepartmentTeamSection;
