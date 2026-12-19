import { memo } from "react";

const StatsGrid = ({ children, className = "", coloumns = 4 }) => {
  return (
    <div
      style={{ "--grid-columns": coloumns, }}
      className={`grid w-full grid-cols-2 gap-[clamp(10px,3vw,14px)] sm:gap-[clamp(8px,1.5vw,16px)] sm:grid-cols-[repeat(var(--grid-columns),minmax(0,1fr))] lg:px-1 ${className}`}
    >
      {children}
    </div>
  );
};

export default memo(StatsGrid);
