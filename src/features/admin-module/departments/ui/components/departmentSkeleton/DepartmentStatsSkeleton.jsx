import StatsCardSkeleton from "../../../../../../shared/ui/components/skeleton/StatsCardSkeleton";
import StatsGrid from "../../../../../../shared/ui/components/StatsGrid";

const DepartmentStatsSkeleton = () => {
  return (
    <StatsGrid coloumns={3} gap={6}>
      {Array.from({ length: 3 }).map((_, index) => (
        <StatsCardSkeleton key={index} />
      ))}
    </StatsGrid>
  );
};

export default DepartmentStatsSkeleton;
