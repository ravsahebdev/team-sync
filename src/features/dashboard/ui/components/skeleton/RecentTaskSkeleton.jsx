import Skeleton from "../../../../../shared/ui/components/skeleton/Skeleton";

const RecentTaskSkeleton = () => {
  return (
    <section className="w-full overflow-hidden rounded-2xl border border-(--border-color) bg-(--bg-surface) p-5 sm:p-7">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Skeleton className="size-6.75 rounded-sm" />
          <Skeleton className="h-7 w-32 rounded-md sm:h-7 sm:w-36" />
        </div>

        {/* ActionButton dimensions */}
        <Skeleton className="h-10 w-27 rounded-lg" />
      </div>

      {/* Responsee Cards */}
      <div className="flex flex-col gap-3 md:hidden">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="flex flex-col gap-3 rounded-xl border border-(--border-color) bg-(--bg-surface) p-4 sm:p-5 sm:gap-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <Skeleton className="size-4.5 shrink-0 rounded-sm" />
                <Skeleton className="h-4 w-28 rounded-sm" />
              </div>

              <Skeleton className="h-6 w-20 shrink-0 rounded-full" />
            </div>

            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <Skeleton className="size-8 shrink-0 rounded-full" />
                <Skeleton className="h-4 w-24 rounded-sm" />
              </div>

              <Skeleton className="h-6 w-16 shrink-0 rounded-full" />
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-162.5 table-fixed">
          <thead>
            <tr className="rounded-xl bg-(--bg-hover) text-sm font-semibold text-(--text-secondary)">
              <th className="w-[35%] rounded-l-xl px-5 py-3.5 text-left">
                <Skeleton className="h-4 w-24 rounded-sm" />
              </th>

              <th className="w-[20%] px-5 py-3 text-center">
                <Skeleton className="h-4 w-20 mx-auto rounded-sm" />
              </th>

              <th className="w-[25%] px-5 py-3 text-center">
                <Skeleton className="h-4 w-16 mx-auto rounded-sm" />
              </th>

              <th className="w-[20%] rounded-r-xl px-5 py-3 text-center">
                <Skeleton className="h-4 w-16 mx-auto rounded-sm" />
              </th>
            </tr>
          </thead>

          <tbody>
            {Array.from({ length: 4 }).map((_, index) => (
              <tr key={index} className="border-b border-(--border-color)">
                <td className="px-5 py-4 text-center">
                  <div className="flex min-w-0 items-center gap-3">
                    <Skeleton className="size-5.25 shrink-0 rounded-sm" />
                    <Skeleton className="h-4 w-36 max-w-70 rounded-sm" />
                  </div>
                </td>

                <td className="py-4 text-center">
                  <div className="flex items-center gap-[clamp(8px,1.2vw,12px)]">
                    <Skeleton className="size-9 shrink-0 rounded-full" />
                    <Skeleton className="h-4 w-24 max-w-40 rounded-sm" />
                  </div>
                </td>

                <td className="px-5 py-4 text-center">
                  <Skeleton className="h-9 w-20 mx-auto rounded-full" />
                </td>

                <td className="py-4 text-center">
                  <Skeleton className="h-9 w-24 mx-auto rounded-full" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default RecentTaskSkeleton;
