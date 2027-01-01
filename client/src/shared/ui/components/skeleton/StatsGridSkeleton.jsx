import StatsCardSkeleton from "./StatsCardSkeleton";

const StatsGridSkeleton = ({
  showExtraInfo = false,
  extraInfoFromIndex = 0,
}) => {
  return (
    <div
      style={{ "--grid-columns": 4 }}
      className="grid w-full grid-cols-2 gap-[clamp(10px,3vw,14px)] sm:gap-[clamp(8px,1.5vw,16px)] sm:grid-cols-[repeat(var(--grid-columns),minmax(0,1fr))] lg:px-1"
    >
      {Array.from({ length: 4 }).map((_, index) => (
        <StatsCardSkeleton
          key={index}
          showExtraInfo={showExtraInfo && index >= extraInfoFromIndex}
        />
      ))}
    </div>
  );
};
export default StatsGridSkeleton;
