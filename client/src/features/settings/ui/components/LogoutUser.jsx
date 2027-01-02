import { useState } from "react";
import { LogOut } from "lucide-react";
import useLogout from "../../hooks/useLogout";
import LogoutConfirmModal from "./LogoutConfirmModal";

const LogoutUser = () => {
  const { handleLogout, isPending } = useLogout();
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-base font-semibold text-(--text-primary) sm:text-lg">
          Session Management
        </h2>
        <p className="mt-1 text-xs text-(--text-muted) sm:text-sm">
          Sign out from your active TeamSync session on this device.
        </p>
      </div>

      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-(--border-color)/75 bg-(--bg-surface) p-4 sm:flex-row sm:items-center sm:px-5 sm:py-4.5">
        <div>
          <p className="text-sm font-semibold text-(--text-primary)">
            Sign Out of TeamSync
          </p>
          <p className="mt-0.5 text-xs text-(--text-muted)">
            Ends your current session and clears your authentication cookies.
          </p>
        </div>

        <button
          type="button"
          disabled={isPending}
          onClick={() => setIsConfirmOpen(true)}
          className="inline-flex min-h-10 w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-5 py-2 text-xs font-semibold text-red-500 transition hover:bg-red-500/15 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:text-sm"
        >
          <LogOut size={15} aria-hidden="true" />
          <span>Sign Out</span>
        </button>
      </div>

      {isConfirmOpen && (
        <LogoutConfirmModal
          isPending={isPending}
          onClose={() => {
            if (!isPending) setIsConfirmOpen(false);
          }}
          onConfirm={handleLogout}
        />
      )}
    </section>
  );
};

export default LogoutUser;
