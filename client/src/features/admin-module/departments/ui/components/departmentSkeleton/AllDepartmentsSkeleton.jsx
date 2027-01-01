import { memo } from "react";
import PageHeaderSkeleton from "../../../../../../shared/ui/components/skeleton/PageHeaderSkeleton";
import DepartmentStatsSkeleton from "./DepartmentStatsSkeleton";
import DepartmentDirectorySkeleton from "./DepartmentDirectorySkeleton";

const AllDepartmentsSkeleton = () => {
  return (
    <main className="space-y-4 sm:space-y-5.5 pb-8">
      {/* Page Header */}
      <PageHeaderSkeleton showAction className="h-33 flex-col items-start sm:flex-row" />

      {/* Department Statistics */}
      <DepartmentStatsSkeleton />

      {/* Department Directory */}
      <DepartmentDirectorySkeleton />

    </main>
  );
};

export default memo(AllDepartmentsSkeleton);
