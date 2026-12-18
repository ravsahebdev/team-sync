import Skeleton from "../../../../../../shared/ui/components/skeleton/Skeleton";

const DepartmentCardSkeleton = () => {
  return (
    <article className="rounded-xl border border-(--border-color) bg-(--bg-surface) py-4">
      {/* Header */}
      <div className="flex items-start justify-between px-8">
        <Skeleton className="size-12 shrink-0 rounded-xl" />

        {/* Action Icons */}
        <div className="flex items-center gap-2 pt-1">
          <Skeleton className="size-[30px] rounded-lg" />
          <Skeleton className="size-[30px] rounded-lg" />
          <Skeleton className="size-[30px] rounded-lg" />
        </div>
      </div>

      {/* Department Details */}
      <div className="mt-4 px-8">
        <Skeleton className="h-7 w-36 max-w-full rounded-md" />

        <div className="mt-1 space-y-2">
          <Skeleton className="h-4 w-full rounded-sm" />
          <Skeleton className="h-4 w-4/5 rounded-sm" />
        </div>
      </div>

      {/* Divider */}
      <div className="my-3 border-t border-(--border-color)" />

      {/* Manager and Members */}
      <div className="flex items-center justify-between gap-3 px-8">
        {/* Manager */}
        <div className="flex min-w-0 items-center gap-3">
          <Skeleton className="size-9 shrink-0 rounded-full" />

          <div className="min-w-0 space-y-2">
            <Skeleton className="h-4 w-28 rounded-sm" />
            <Skeleton className="h-4 w-24 max-w-full rounded-sm" />
          </div>
        </div>

        {/* Members */}
        <div className="shrink-0 space-y-3.5 text-right">
          <Skeleton className="ml-auto h-5 w-10 rounded-sm" />
          <Skeleton className="ml-auto h-3 w-12 rounded-sm" />
        </div>
      </div>

      {/* Footer */}
      <div className="mt-4 flex items-center justify-between gap-3 border-t border-(--border-color) px-8 pt-4">
        <div className="flex items-center gap-1.5">
          <Skeleton className="size-[15px] rounded-sm" />
          <Skeleton className="h-3 w-24 rounded-sm" />
        </div>

        <Skeleton className="h-4 w-24 rounded-sm" />
      </div>
    </article>
  );
};

export default DepartmentCardSkeleton;
