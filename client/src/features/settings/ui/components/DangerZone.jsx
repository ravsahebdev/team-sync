import { AlertTriangle } from "lucide-react";

const DangerZone = () => {
  return (
    <section className="rounded-2xl border border-red-500/25 bg-red-500/[0.04] p-4 sm:px-5 sm:py-4.5">
      <div className="flex items-start gap-3">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-red-500/10 text-red-500">
          <AlertTriangle size={17} aria-hidden="true" />
        </div>

        <div>
          <h3 className="text-sm font-semibold text-red-500">
            Account Protection Policy
          </h3>
          <p className="mt-1 text-xs leading-5 text-(--text-muted)">
            Account deactivation and permanent deletion are restricted to
            organization administrators to prevent accidental data loss.
          </p>
        </div>
      </div>
    </section>
  );
};

export default DangerZone;
