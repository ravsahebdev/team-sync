import { memo } from "react";
import { CalendarDays } from "lucide-react";

const DashboardHeader = () => {
  const date = new Date();

  const day = date.getDate();
  const month = date.getMonth() + 1;
  const year = date.getFullYear();

  return (
    <div className="relative overflow-hidden">
      <div className="relative z-10 px-1 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-[2.1rem] font-semibold text-(--text-primary)">
            Welcome back!
          </h1>

          <p className="text-(--text-secondary)">
            Here's what's happening with your team today.
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-3 rounded-xl border border-(--border-color) bg-(--bg-surface) px-4 py-3">
          <div className="flex size-10 items-center justify-center rounded-lg bg-(--bg-hover) text-(--text-primary)">
            <CalendarDays size={21} />
          </div>

          <div>
            <p className="text-xs text-(--text-muted)">Today</p>
            <p className="text-sm font-semibold text-(--text-primary)">
              {day}/{month}/{year}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(DashboardHeader);
