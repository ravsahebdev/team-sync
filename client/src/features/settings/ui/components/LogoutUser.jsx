import { Loader2, LogOut } from "lucide-react";
import useLogout from "../../hooks/useLogout";

const LogoutUser = () => {
  const { handleLogout, isPending } = useLogout();

  return (
    <section className="rounded-2xl border border-(--border-color) bg-(--bg-surface) p-5 sm:p-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3.5">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-500">
            <LogOut size={20} aria-hidden="true" />
          </div>

          <div>
            <h2 className="text-base font-semibold text-(--text-primary)">
              Sign Out
            </h2>
            <p className="mt-0.5 text-xs text-(--text-muted)">
              End your active session and clear authentication cookies on this
              device.
            </p>
          </div>
        </div>

        <button
          type="button"
          disabled={isPending}
          onClick={handleLogout}
          className="inline-flex min-h-10 w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-5 py-2 text-sm font-semibold text-red-500 transition hover:bg-red-500/15 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {isPending ? (
            <Loader2 size={16} className="animate-spin" aria-hidden="true" />
          ) : (
            <LogOut size={16} aria-hidden="true" />
          )}
          <span>{isPending ? "Signing Out..." : "Sign Out"}</span>
        </button>
      </div>
    </section>
  );
};

export default LogoutUser;
