import { memo } from "react";

const StatsGrid = ({ children, className = "" }) => {
  return (
    <div className={`grid w-full grid-cols-4 gap-4 px-1 ${className}`}>
      {children}
    </div>
  );
};

export default memo(StatsGrid);
