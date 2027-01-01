import { CalendarDays } from "lucide-react";
import PageHeader from "../../../../shared/ui/components/PageHeader";

const DashboardHeader = () => {
  const date = new Date();
  let dateString = date.toLocaleDateString("en-GB");

  return (
    <div className="flex flex-row items-center justify-between gap-1">
      <PageHeader
        heading="Welcome back!"
        subtitle="Here's what's happening with your team today."
      />

      <div className="flex shrink-0 items-center gap-[clamp(4px,2vw,9px)] rounded-md sm:rounded-xl border border-(--border-color) bg-(--bg-surface) px-[2.2%] py-[clamp(8px,2.2%,11px)] md:px-4">
        <div className="flex size-[clamp(30px,6vmin,40px)] items-center justify-center rounded-lg bg-(--bg-hover) text-(--text-primary)">
          <CalendarDays size={19} />
        </div>

        <div>
          <p className="text-[10px] text-(--text-muted) md:text-xs">Today</p>
          <p className="text-xs font-semibold text-(--text-primary) md:text-sm">
            {dateString}
          </p>
        </div>
      </div>
    </div>
  );
};

export default DashboardHeader;
