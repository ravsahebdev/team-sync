import { memo } from "react";

const StatsCard = ({ title, value, icon: Icon, color, bg, extraInfo }) => {
  return (
    <div className="py-[clamp(12px,4vmin,16px)] px-[clamp(8px,3vmin,20px)] sm:px-[clamp(4px,1.8vw,20px)] lg:py-4.5 rounded-xl border border-(--border-color) bg-(--bg-surface)">
      <div className="flex justify-between items-center">
        <p className="text-sm sm:text-[clamp(12px,1.8vw,14px)] md:text-sm text-(--text-secondary) whitespace-nowrap">
          {title}
        </p>

        <div className="flex items-center gap-2" >
          {extraInfo && (
            <p className="hidden xl:block text-xs text-(--text-secondary) whitespace-nowrap">
              {extraInfo}
            </p>
          )}

          <div className={`p-1 md:p-2 rounded-lg shrink-0 ${bg} ${color}`}>
            <Icon size={18} />
          </div>
        </div>
      </div>

      <h2 className="mt-3.25 md:mt-4 pl-0.5  md:pl-0 text-2xl md:text-3xl font-bold text-(--text-primary)">
        {value}
      </h2>
    </div>
  );
};

export default memo(StatsCard);
