import Skeleton from "../../../../../../shared/ui/components/skeleton/Skeleton";

const PreviewDepartmentSkeleton = () => {
  return (
    <aside className="space-y-6 xl:sticky xl:top-6">
      {/* Department Preview */}
      <section className="overflow-hidden rounded-2xl border border-(--border-color) bg-(--bg-surface) shadow-(--shadow-md)">
        {/* Preview Header */}
        <div className="border-b border-(--border-color) p-5">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0 flex-1">
              <Skeleton className="h-5 w-36 rounded-md" />
              <Skeleton className="mt-2 h-4 w-48 max-w-full rounded-md" />
            </div>

            <Skeleton className="h-6 w-16 shrink-0 rounded-full" />
          </div>
        </div>

        {/* Preview Details */}
        <div className="p-5">
          <Skeleton className="size-14 rounded-2xl" />

          <Skeleton className="mt-4 h-7 w-48 max-w-full rounded-md" />

          <div className="mt-2 space-y-2">
            <Skeleton className="h-4 w-full rounded-sm" />
            <Skeleton className="h-4 w-4/5 rounded-sm" />
          </div>

          {/* Preview Stats */}
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-(--border-color) bg-(--bg-main) p-3">
              <Skeleton className="size-[18px] rounded-sm" />
              <Skeleton className="mt-3 h-7 w-10 rounded-sm" />
              <Skeleton className="mt-2 h-3 w-20 max-w-full rounded-sm" />
            </div>

            <div className="rounded-xl border border-(--border-color) bg-(--bg-main) p-3">
              <Skeleton className="size-[18px] rounded-sm" />
              <Skeleton className="mt-3 h-5 w-16 rounded-sm" />
              <Skeleton className="mt-2 h-3 w-24 max-w-full rounded-sm" />
            </div>
          </div>

          {/* Manager Information */}
          <div className="mt-5">
            <Skeleton className="mb-3 h-3 w-32 rounded-sm" />

            <div className="flex items-center gap-3 rounded-xl border border-(--border-color) bg-(--bg-main) p-3">
              <Skeleton className="size-11 shrink-0 rounded-full" />

              <div className="min-w-0 flex-1 space-y-2">
                <Skeleton className="h-4 w-28 max-w-full rounded-sm" />
                <Skeleton className="h-3 w-40 max-w-full rounded-sm" />
              </div>
            </div>
          </div>

          {/* Preview Footer */}
          <div className="mt-5 flex items-center gap-2 border-t border-(--border-color) pt-4">
            <Skeleton className="size-2 shrink-0 rounded-full" />
            <Skeleton className="h-3 w-36 rounded-sm" />
          </div>
        </div>
      </section>

      {/* Setup Checklist */}
      <section className="rounded-2xl border border-(--border-color) bg-(--bg-surface) p-5 shadow-(--shadow-md)">
        {/* Checklist Header */}
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <Skeleton className="h-5 w-32 rounded-md" />
            <Skeleton className="mt-2 h-4 w-52 max-w-full rounded-sm" />
          </div>

          <Skeleton className="h-7 w-12 shrink-0 rounded-lg" />
        </div>

        {/* Progress */}
        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between">
            <Skeleton className="h-3 w-32 rounded-sm" />
            <Skeleton className="h-3 w-8 rounded-sm" />
          </div>

          <Skeleton className="h-2 w-full rounded-full" />
        </div>

        {/* Checklist Items */}
        <div className="mt-5 space-y-3">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="flex items-center gap-3 rounded-xl border border-(--border-color) bg-(--bg-main) p-3"
            >
              <Skeleton className="size-10 shrink-0 rounded-xl" />

              <div className="min-w-0 flex-1 space-y-2">
                <Skeleton className="h-4 w-32 max-w-full rounded-sm" />
                <Skeleton className="h-3 w-40 max-w-full rounded-sm" />
              </div>

              <Skeleton className="size-[19px] shrink-0 rounded-full" />
            </div>
          ))}
        </div>

        {/* Checklist Footer */}
        <div className="mt-5 flex items-start gap-2 rounded-xl border border-(--border-color) p-3">
          <Skeleton className="mt-0.5 size-4 shrink-0 rounded-sm" />

          <div className="min-w-0 flex-1 space-y-2">
            <Skeleton className="h-3 w-full rounded-sm" />
            <Skeleton className="h-3 w-4/5 rounded-sm" />
          </div>
        </div>
      </section>
    </aside>
  );
};

export default PreviewDepartmentSkeleton;
