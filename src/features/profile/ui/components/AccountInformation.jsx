import { memo } from "react";
import { CalendarDays, Clock, Fingerprint, Layers3 } from "lucide-react";

const formatDate = (date) => {
  if (!date) return "Not available";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Not available";
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};
console.log('account info...');

const AccountInformation = ({ employeeId, createdAt, updatedAt }) => {
  const accountDetails = [
    {
      label: "Employee ID",
      value: employeeId || "Not available",
      icon: Fingerprint,
    },
    {
      label: "Joined On",
      value: formatDate(createdAt),
      icon: CalendarDays,
    },
    {
      label: "Last Updated",
      value: formatDate(updatedAt),
      icon: Clock,
    },
  ];

  return (
    <section className="rounded-2xl border border-(--border-color) bg-(--bg-surface) p-5 md:p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-xl bg-(--bg-hover) text-(--text-secondary)">
          <Layers3 size={22} />
        </div>

        <div>
          <h3 className="text-lg font-semibold text-(--text-primary)">
            Account Information
          </h3>
          <p className="text-sm text-(--text-muted)">
            System and account related details.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 border-t border-(--border-color) pt-5 sm:grid-cols-2 lg:grid-cols-3">
        {accountDetails.map(({ label, value, icon: Icon }) => (
          <div key={label} className="flex min-w-0 items-start gap-3">
            <Icon
              size={19}
              className="mt-0.5 shrink-0 text-(--text-secondary)"
            />

            <div className="min-w-0">
              <p className="text-xs text-(--text-muted)">{label}</p>
              <p className="mt-2 break-all text-sm font-semibold text-(--text-primary)">
                {value}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default memo(AccountInformation);
