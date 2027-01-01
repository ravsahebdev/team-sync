import { memo } from "react";
import Skeleton from "../../../../../../shared/ui/components/skeleton/Skeleton";

const EmployeeFormSkeleton = () => {
  return (
    <div className="space-y-5" aria-busy="true">
      <span className="sr-only" role="status">
        Loading employee details…
      </span>

      {/* Personal Information Section */}
      <section className="rounded-xl border border-(--border-color) bg-(--bg-surface) p-5 md:p-6">
        <div className="mb-6 flex items-center gap-3">
          <Skeleton className="size-9 rounded-lg" />

          <div>
            <Skeleton className="h-6 w-40 rounded-md" />
            <Skeleton className="mt-1 h-4 w-56 rounded-md" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="flex flex-col gap-2">
            <Skeleton className="h-5 w-24 rounded-md" />
            <Skeleton className="h-[46px] w-full rounded-lg" />
          </div>

          <div className="flex flex-col gap-2">
            <Skeleton className="h-5 w-24 rounded-md" />
            <Skeleton className="h-[46px] w-full rounded-lg" />
          </div>
        </div>
      </section>

      {/* Employment Details Section */}
      <section className="rounded-xl border border-(--border-color) bg-(--bg-surface) p-5 md:p-6">
        <div className="mb-6 flex items-center gap-3">
          <Skeleton className="size-9 rounded-lg" />

          <div>
            <Skeleton className="h-6 w-40 rounded-md" />
            <Skeleton className="mt-1 h-4 w-56 rounded-md" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="flex flex-col gap-2">
            <Skeleton className="h-5 w-24 rounded-md" />
            <Skeleton className="h-[46px] w-full rounded-lg" />
          </div>

          <div className="flex flex-col gap-2">
            <Skeleton className="h-5 w-24 rounded-md" />
            <Skeleton className="h-[46px] w-full rounded-lg" />
          </div>

          <div>
            <Skeleton className="mb-2 h-5 w-28 rounded-md" />
            <div className="grid grid-cols-2 gap-3">
              <Skeleton className="h-11 rounded-lg" />
              <Skeleton className="h-11 rounded-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Form Actions */}
      <div className="flex flex-wrap items-center justify-end gap-3 pt-2 pb-6">
        <Skeleton className="h-11 w-24 rounded-lg" />
        <Skeleton className="h-11 w-40 rounded-lg" />
      </div>
    </div>
  );
};

export default memo(EmployeeFormSkeleton);
