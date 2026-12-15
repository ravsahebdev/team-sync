import { memo } from "react";

const StatsCard = ({ title, value, icon: Icon, color, bg, extraInfo }) => {
  return (
      <div className="p-5 rounded-xl border border-(--border-color) bg-(--bg-surface)">
        <div className="flex justify-between items-center">
          <p className="text-sm text-(--text-secondary) whitespace-nowrap">
            {title}
          </p>

          <div className="flex items-center gap-2">
            {extraInfo && (
              <p className="text-xs text-(--text-secondary) whitespace-nowrap">
                {extraInfo}
              </p>
            )}

            <div className={`p-2 rounded-lg shrink-0 ${bg} ${color}`}>
              <Icon size={20} />
            </div>
          </div>
        </div>

        <h2 className="mt-4 text-3xl font-bold text-(--text-primary)">
          {value}
        </h2>
      </div>
  );
};

export default memo(StatsCard);
