import { AlertTriangle } from "lucide-react";

const DangerZone = () => {
  return (
    <section className="rounded-2xl border border-red-500/25 bg-red-500/[0.04] p-5 sm:p-6">
      <div className="flex items-start gap-3.5">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-500">
          <AlertTriangle size={19} aria-hidden="true" />
        </div>

        <div>
          <h2 className="text-sm font-semibold text-red-500">
            Account Protection Policy
          </h2>
          <p className="mt-1 text-xs leading-5 text-(--text-muted)">
            Account deactivation and permanent deletion are restricted to
            organization administrators to prevent accidental data loss. Contact
            your workspace admin for account lifecycle requests.
          </p>
        </div>
      </div>
    </section>
  );
};

export default DangerZone;
