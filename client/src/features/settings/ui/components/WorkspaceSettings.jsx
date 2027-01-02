import {
  ArrowUpRight,
  Building2,
  Calendar,
  Mail,
  Shield,
  UserCheck,
} from "lucide-react";
import { useSelector } from "react-redux";
import { Link } from "react-router";

import { getInitials } from "../../../../shared/utils/getInitials";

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
    { icon: Building2, label: "Organization", value: "TeamSync Workspace" },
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
    { icon: Mail, label: "Work Email", value: employee?.email || "--" },
    { icon: Calendar, label: "Member Since", value: joinedDate },
  ];

  return (
    <section className="space-y-4">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-base font-semibold text-(--text-primary) sm:text-lg">
            Workspace &amp; Account
          </h2>
          <p className="mt-1 text-xs text-(--text-muted) sm:text-sm">
            Your assigned organization role and workspace membership details.
          </p>
        </div>

        <Link
          to="/home/my-profile"
          className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-(--border-color) bg-(--bg-surface) px-3.5 py-1.5 text-xs font-medium text-(--text-primary) transition hover:border-(--tertiary)/45 hover:text-(--tertiary)"
        >
          <span>Open Full Profile</span>
          <ArrowUpRight size={13} aria-hidden="true" />
        </Link>
      </div>

      <div className="rounded-2xl border border-(--border-color)/75 bg-(--bg-surface) p-4 sm:p-5">
        {/* Identity Header */}
        <div className="mb-4 flex items-center gap-3.5 border-b border-(--border-color)/60 pb-4">
          {employee?.avatar ? (
            <img
              src={employee.avatar}
              alt=""
              className="size-11 shrink-0 rounded-xl border border-(--border-color) object-cover"
            />
          ) : (
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-(--tertiary)/30 bg-(--tertiary)/10 text-sm font-bold text-(--tertiary)">
              {getInitials(employee?.name || "TS")}
            </div>
          )}

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-(--text-primary)">
              {employee?.name || "TeamSync Member"}
            </p>
            <p className="truncate text-xs text-(--text-muted)">
              {employee?.email || ""}
            </p>
          </div>
        </div>

        {/* Metadata Grid */}
        <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {infoItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center gap-3 rounded-xl border border-(--border-color)/60 bg-(--bg-main) p-3.5"
              >
                <div className="flex size-8.5 shrink-0 items-center justify-center rounded-lg bg-(--bg-surface) text-(--tertiary)">
                  <Icon size={16} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <dt className="text-[11px] font-medium text-(--text-muted)">
                    {item.label}
                  </dt>
                  <dd
                    className={`mt-0.5 truncate text-xs font-semibold text-(--text-primary) sm:text-sm ${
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
      </div>
    </section>
  );
};

export default WorkspaceSettings;
