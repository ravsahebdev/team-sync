import { memo } from "react";
import { Info, UserRound, Mail, Building2, ShieldCheck } from "lucide-react";

const PersonalInformation = ({ name, email, department, role }) => {
  const profileDetails = [
    { label: "Full Name", value: name, icon: UserRound },
    { label: "Email Address", value: email, icon: Mail },
    { label: "Department", value: department, icon: Building2 },
    { label: "Account Role", value: role, icon: ShieldCheck },
  ];
console.log('presonal info...');

  return (
    <section className="rounded-2xl border border-(--border-color) bg-(--bg-surface) p-5 md:p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-xl bg-(--bg-hover) text-(--text-secondary)">
          <Info size={22} />
        </div>

        <div>
          <h3 className="text-lg font-semibold text-(--text-primary)">
            Personal Information
          </h3>
          <p className="text-sm text-(--text-muted)">
            Your registered account information.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {profileDetails.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="flex min-w-0 items-center gap-4 rounded-xl border border-(--border-color) p-4 transition-colors hover:bg-(--bg-hover)/20"
          >
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-(--bg-hover) text-(--text-secondary)">
              <Icon size={20} />
            </div>

            <div className="min-w-0">
              <p className="text-xs text-(--text-muted)">{label}</p>
              <p className="mt-1 truncate text-sm font-semibold capitalize text-(--text-primary)">
                {value || "Not available"}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default memo(PersonalInformation);
