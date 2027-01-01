import Skeleton from "../../../../../../shared/ui/components/skeleton/Skeleton";
import DepartmentCardSkeleton from "./DepartmentCardSkeleton";

const DepartmentDirectorySkeleton = () => {
  return (
    <section className="space-y-5">
      {/* Directory Heading */}
      <div className="flex flex-col justify-between gap-3 mt-6.5 sm:flex-row sm:items-center">
        <div>
          <Skeleton className="h-6 w-48 rounded-md" />
          <Skeleton className="mt-2 h-4 w-80 max-w-full rounded-sm" />
        </div>

        <Skeleton className="h-4 w-36 rounded-sm" />
      </div>

      {/* Search & Sort Toolbar */}
      <div className="flex flex-col gap-3 rounded-xl border border-(--border-color) bg-(--bg-surface) p-4 sm:flex-row sm:items-center">
        {/* Search */}
        <Skeleton className="h-10.5 w-full min-w-0 flex-1 rounded-lg" />

        {/* Sort Dropdown */}
        <Skeleton className="h-10.5 w-full rounded-lg sm:w-48" />
      </div>

      {/* Department Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 2xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <DepartmentCardSkeleton key={index} />
        ))}
      </div>
    </section>
  );
};

export default DepartmentDirectorySkeleton;
