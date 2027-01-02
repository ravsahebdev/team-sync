import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import TeamSyncLogo from "../../../assets/TeamSync_Logo.png";

const AppBootSplash = () => {
  const [isSlowWake, setIsSlowWake] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsSlowWake(true);
    }, 3500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-(--bg-main) px-5 text-center text-(--text-primary)"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute size-72 rounded-full bg-(--tertiary)/10 blur-[110px]"
      />

      <div className="relative z-10 flex w-full max-w-sm flex-col items-center rounded-2xl border border-(--border-color)/80 bg-(--bg-surface) px-7 py-9 shadow-(--shadow-md)">
        <img
          src={TeamSyncLogo}
          alt="TeamSync"
          className="h-11 w-auto max-w-45 object-contain"
        />

        <div className="mt-6 flex items-center gap-2.5 text-sm font-semibold text-(--text-primary)">
          <Loader2
            size={18}
            aria-hidden="true"
            className="animate-spin text-(--tertiary)"
          />
          <span>Connecting to workspace...</span>
        </div>

        <p className="mt-2 text-xs leading-5 text-(--text-muted)">
          {isSlowWake
            ? "Waking up the cloud server after inactivity — this usually takes 15–30 seconds on first visit."
            : "Verifying your session and syncing latest workspace updates."}
        </p>

        {/* Progress shimmer bar */}
        <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-(--bg-hover)">
          <div className="h-full w-full skeleton-shimmer rounded-full" />
        </div>
      </div>
    </div>
  );
};

export default AppBootSplash;
