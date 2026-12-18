import { LogOut } from "lucide-react";
import useLogout from "../../hooks/useLogout";

const LogoutUser = () => {
  const { handleLogout, isPending } = useLogout();

  return (
    <section className="rounded-2xl border border-(--border-color) bg-(--bg-surface) p-5 sm:p-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-xl bg-red-500/10 text-red-500">
            <LogOut size={21} />
          </div>

          <div>
            <h2 className="font-semibold text-(--text-primary)">Logout</h2>
            <p className="mt-1 text-xs text-(--text-muted)">
              Sign out of your TeamSync account.
            </p>
          </div>
        </div>

        <button
          type="button"
          className="flex w-fit items-center justify-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-5 py-2.5 text-sm font-semibold text-red-500 transition hover:bg-red-500/15"
          disabled={isPending}
          onClick={handleLogout}
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </section>
  );
};

export default LogoutUser;
