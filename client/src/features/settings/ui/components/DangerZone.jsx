import { AlertTriangle } from "lucide-react";

const DangerZone = () => {
  return (
    <section className="rounded-2xl border border-red-500/25 bg-red-500/5 p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-500">
          <AlertTriangle size={20} />
        </div>

        <div>
          <h2 className="font-semibold text-red-500">Danger Zone</h2>
          <p className="mt-1 text-xs leading-5 text-(--text-muted)">
            Account deletion and other permanent actions will be managed here.
            These actions require additional confirmation.
          </p>
        </div>
      </div>
    </section>
  );
};

export default DangerZone;
