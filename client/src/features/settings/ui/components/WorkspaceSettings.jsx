import { Building2, Calendar, Mail, Shield, UserCheck } from "lucide-react";
import { useSelector } from "react-redux";

const WorkspaceSettings = () => {
  const employee = useSelector((store) => store.auth.employee);

  const joinedDate = employee?.createdAt
    ? new Date(employee.createdAt).toLocaleDateString(undefined, {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "--";

  const infoItems = [
    {
      icon: Building2,
      label: "Organization",
      value: "TeamSync Workspace",
    },
    {
      icon: Shield,
      label: "Access Role",
      value: employee?.role || "Employee",
      capitalize: true,
    },
    {
      icon: UserCheck,
      label: "Department",
      value: employee?.department || "Common",
      capitalize: true,
    },
    {
      icon: Mail,
      label: "Work Email",
      value: employee?.email || "--",
    },
    {
      icon: Calendar,
      label: "Member Since",
      value: joinedDate,
    },
  ];

  return (
    <section className="space-y-5 rounded-2xl border border-(--border-color) bg-(--bg-surface) p-5 sm:p-6">
      <div className="flex items-center gap-3.5 border-b border-(--border-color) pb-5">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-(--tertiary)/10 text-(--tertiary)">
          <Building2 size={20} aria-hidden="true" />
        </div>

        <div>
          <h2 className="text-base font-semibold text-(--text-primary)">
            Workspace &amp; Account Details
          </h2>
          <p className="mt-0.5 text-xs text-(--text-muted)">
            Your assigned organization role and workspace membership metadata.
          </p>
        </div>
      </div>

      <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {infoItems.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="flex items-center gap-3 rounded-xl border border-(--border-color) bg-(--bg-main) p-3.5"
            >
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-(--bg-hover) text-(--tertiary)">
                <Icon size={17} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <dt className="text-[11px] font-medium text-(--text-muted)">
                  {item.label}
                </dt>
                <dd
                  className={`mt-0.5 truncate text-sm font-semibold text-(--text-primary) ${
                    item.capitalize ? "capitalize" : ""
                  }`}
                >
                  {item.value}
                </dd>
              </div>
            </div>
          );
        })}
      </dl>
    </section>
  );
};

export default WorkspaceSettings;
