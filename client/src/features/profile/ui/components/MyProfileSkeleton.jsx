import Skeleton from "../../../../shared/ui/components/skeleton/Skeleton";

const MyProfileSkeleton = () => {
  return (
    <div className="w-full space-y-6">
      {/* Profile Header */}
      <div className="space-y-2 pt-2">
        <Skeleton className="skeleton-shimmer h-8 w-40 rounded-lg" />
        <Skeleton className="skeleton-shimmer h-4 w-64 rounded-md" />
      </div>

      {/* Profile Card */}
      <section className="overflow-hidden rounded-2xl border border-(--border-color) bg-(--bg-surface)">
        {/* Cover */}
        <Skeleton className="skeleton-shimmer h-36 w-full rounded-none" />

        {/* Profile Content */}
        <div className="px-7 pt-5 pb-6 sm:px-9">
          <div className="-mt-16 flex items-end gap-6 sm:gap-8">
            {/* Avatar */}
            <Skeleton className="skeleton-shimmer size-28 shrink-0 rounded-2xl sm:size-38" />

            {/* Profile Details */}
            <div className="mb-2 flex-1 space-y-3 pb-0.5">
              <Skeleton className="skeleton-shimmer h-6 w-36 rounded-md" />

              <div className="mt-5 flex flex-wrap gap-3">
                <Skeleton className="skeleton-shimmer h-4 w-16 rounded-md" />
                <Skeleton className="skeleton-shimmer h-4 w-20 rounded-md" />
              </div>

              <Skeleton className="skeleton-shimmer h-7 w-20 rounded-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Personal Information */}
      <Skeleton className="skeleton-shimmer h-60 w-full rounded-2xl" />

      {/* Account Information */}
      <Skeleton className="skeleton-shimmer h-50 w-full rounded-2xl" />
    </div>
  );
};

export default MyProfileSkeleton;
