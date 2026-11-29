import Skeleton from "../../../../../../shared/ui/components/skeleton/Skeleton";

const EmployeePageSkeleton = () => {
  return (
    <div className="w-full pt-5 space-y-7">
      <Skeleton className="skeleton-shimmer h-20 w-full rounded-xl" />
      <Skeleton className="skeleton-shimmer h-40 w-full rounded-xl" />
      <Skeleton className="skeleton-shimmer h-40 w-full rounded-xl" />
    </div>
  );
};

export default EmployeePageSkeleton;
