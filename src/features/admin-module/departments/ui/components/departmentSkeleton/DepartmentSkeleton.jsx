import { memo } from "react";
import PageHeaderSkeleton from "../../../../../../shared/ui/components/skeleton/PageHeaderSkeleton";
import CreateDepartmentSkeleton from "./CreateDepartmentSkeleton";
import PreviewDepartmentSkeleton from "./PreviewDepartmentSkeleton";

const DepartmentSkeleton = () => {
  return (
    <main className="animate-pulse space-y-5.5 pb-8">
      {/* Department Header */}
      <PageHeaderSkeleton showAction /> 

      {/* Main Content */}
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        {/* Left Side - Create Department Form */}
        <CreateDepartmentSkeleton />

        {/* Right Side - Preview & Checklist */}
        <PreviewDepartmentSkeleton />
      </div>
    </main>
  );
};

export default memo(DepartmentSkeleton);
