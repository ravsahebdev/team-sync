import Skeleton from "../../../../../../shared/ui/components/skeleton/Skeleton";

const CreateDepartmentSkeleton = () => {
  return (
    <div className="min-w-0">
      <section className="overflow-hidden rounded-2xl border border-(--border-color) bg-(--bg-surface) shadow-(--shadow-md)">
        {/* Form Header */}
        <div className="flex items-center gap-4 border-b border-(--border-color) p-5 sm:p-6">
          <Skeleton className="size-12 shrink-0 rounded-xl" />

          <div className="min-w-0 flex-1">
            <Skeleton className="h-6 w-48 max-w-full rounded-md" />
            <Skeleton className="mt-2 h-4 w-72 max-w-full rounded-md" />
          </div>
        </div>

        {/* Form Body */}
        <div className="space-y-7 p-5 sm:p-6">
          {/* Basic Information */}
          <section>
            <div className="mb-5 flex items-center gap-2">
              <Skeleton className="size-[18px] rounded-sm" />
              <Skeleton className="h-5 w-36 rounded-md" />
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {/* Department Name */}
              <div>
                <Skeleton className="mb-2 h-4 w-32 rounded-sm" />
                <Skeleton className="h-[46px] w-full rounded-xl" />
              </div>

              {/* Description */}
              <div>
                <Skeleton className="mb-2 h-4 w-24 rounded-sm" />
                <Skeleton className="h-[90px] w-full rounded-xl" />
                <Skeleton className="mt-2 ml-auto h-3 w-12 rounded-sm" />
              </div>
            </div>
          </section>

          <div className="h-px bg-(--border-color)" />

          {/* Department Leadership */}
          <section>
            <div className="mb-5 flex items-center gap-2">
              <Skeleton className="size-[18px] rounded-sm" />
              <Skeleton className="h-5 w-44 rounded-md" />
            </div>

            <Skeleton className="mb-2 h-4 w-32 rounded-sm" />
            <Skeleton className="h-[46px] w-full rounded-xl" />

            {/* Selected Manager */}
            <div className="mt-3 flex items-center gap-3 rounded-xl border border-(--border-color) bg-(--bg-main) p-3">
              <Skeleton className="size-10 shrink-0 rounded-full" />

              <div className="min-w-0 flex-1 space-y-2">
                <Skeleton className="h-4 w-32 max-w-full rounded-sm" />
                <Skeleton className="h-3 w-44 max-w-full rounded-sm" />
              </div>

              <Skeleton className="h-6 w-16 shrink-0 rounded-full" />
            </div>
          </section>

          <div className="h-px bg-(--border-color)" />

          {/* Team Members */}
          <section>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Skeleton className="size-[18px] rounded-sm" />
                <Skeleton className="h-5 w-28 rounded-md" />
              </div>

              <Skeleton className="h-6 w-24 rounded-full" />
            </div>

            <Skeleton className="mb-4 h-4 w-64 max-w-full rounded-sm" />

            {/* Employee Search */}
            <Skeleton className="mb-4 h-[46px] w-full rounded-xl" />

            {/* Employee List */}
            <div className="max-h-96 space-y-2 overflow-hidden pr-1">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 rounded-xl border border-(--border-color) bg-(--bg-main) p-3"
                >
                  <Skeleton className="size-4 shrink-0 rounded-sm" />
                  <Skeleton className="size-10 shrink-0 rounded-full" />

                  <div className="min-w-0 flex-1 space-y-2">
                    <Skeleton className="h-4 w-32 max-w-full rounded-sm" />
                    <Skeleton className="h-3 w-44 max-w-full rounded-sm" />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Form Actions */}
          <div className="flex flex-col-reverse gap-3 border-t border-(--border-color) pt-5 sm:flex-row sm:justify-end">
            <Skeleton className="h-10 w-full rounded-lg sm:w-28" />
            <Skeleton className="h-10 w-full rounded-lg sm:w-44" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default CreateDepartmentSkeleton;
