import { CalendarDays } from "lucide-react";
import PageHeader from "../../../../shared/ui/components/PageHeader";

const DashboardHeader = () => {
  const date = new Date();
  let dateString = date.toLocaleDateString("en-GB");

  return (
    <div className="px-1 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
      <PageHeader
        heading="Welcome back!"
        subtitle="Here's what's happening with your team today."
      />

      <div className="flex shrink-0 items-center gap-3 rounded-xl border border-(--border-color) bg-(--bg-surface) px-4 py-3">
        <div className="flex size-10 items-center justify-center rounded-lg bg-(--bg-hover) text-(--text-primary)">
          <CalendarDays size={21} />
        </div>

        <div>
          <p className="text-xs text-(--text-muted)">Today</p>
          <p className="text-sm font-semibold text-(--text-primary)">
            {dateString}
          </p>
        </div>
      </div>
    </div>
  );
};

export default DashboardHeader;
