import { memo } from "react";

const StatsGrid = ({ children, className = "", coloumns = 4, gap = 4 }) => {
  return (
    <div
      className={`grid w-full grid-cols-${coloumns} gap-${gap} px-1 ${className}`}
    >
      {children}
    </div>
  );
};

export default memo(StatsGrid);
