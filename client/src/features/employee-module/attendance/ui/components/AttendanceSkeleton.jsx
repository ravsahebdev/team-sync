import { memo } from "react";
import PageHeaderSkeleton from "../../../../../shared/ui/components/skeleton/PageHeaderSkeleton";
import StatsGridSkeleton from "../../../../../shared/ui/components/skeleton/StatsGridSkeleton";
import Skeleton from "../../../../../shared/ui/components/skeleton/Skeleton";

const HISTORY_ROWS = [1, 2, 3, 4, 5];

const AttendanceSkeleton = ({ isAdmin = false }) => {
  return (
    <main
      aria-busy="true"
      aria-label="Loading attendance"
      className="w-full space-y-4 sm:space-y-5.5 pb-8"
    >
      {/* Shared Page Header Skeleton */}
      <PageHeaderSkeleton />

      {/* Today's Check-In / Check-Out Hero Card Skeleton */}
      <section className="rounded-2xl border border-(--border-color) bg-(--bg-surface) p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <Skeleton className="h-4 w-40 rounded-md" />
              <Skeleton className="h-5 w-24 rounded-full" />
            </div>

            <Skeleton className="h-8 w-44 rounded-lg sm:h-9" />

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
              <Skeleton className="h-3.5 w-24 rounded-md" />
              <Skeleton className="h-3.5 w-24 rounded-md" />
              <Skeleton className="h-3.5 w-32 rounded-md" />
            </div>
          </div>

          <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center lg:w-auto">
            <Skeleton className="h-11 w-full rounded-xl sm:w-64" />
            <Skeleton className="h-11 w-full shrink-0 rounded-xl sm:w-32" />
          </div>
        </div>
      </section>

      {/* Shared 4-Card Stats Skeleton (uses StatsCardSkeleton) */}
      <StatsGridSkeleton />

      {/* My Attendance History Skeleton */}
      <section className="overflow-hidden rounded-2xl border border-(--border-color) bg-(--bg-surface)">
        <div className="flex flex-col justify-between gap-3 border-b border-(--border-color) p-4 sm:flex-row sm:items-center sm:px-6">
          <div className="space-y-2">
            <Skeleton className="h-5 w-44 rounded-md" />
            <Skeleton className="h-3.5 w-52 rounded-md" />
          </div>

          <div className="flex items-center gap-2">
            <Skeleton className="h-3.5 w-10 rounded-md" />
            <Skeleton className="h-9 w-36 rounded-xl" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-150 border-collapse text-left">
            <thead>
              <tr className="bg-(--table-header-bg)">
                {[1, 2, 3, 4, 5, 6].map((col) => (
                  <th key={col} scope="col" className="px-5 py-3.5">
                    <Skeleton className="h-3 w-16 rounded-sm" />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-(--row-border)">
              {HISTORY_ROWS.map((row) => (
                <tr key={row}>
                  <td className="px-5 py-3.5">
                    <Skeleton className="h-4 w-24 rounded-md" />
                  </td>
                  <td className="px-5 py-3.5">
                    <Skeleton className="h-4 w-16 rounded-md" />
                  </td>
                  <td className="px-5 py-3.5">
                    <Skeleton className="h-4 w-16 rounded-md" />
                  </td>
                  <td className="px-5 py-3.5">
                    <Skeleton className="h-4 w-14 rounded-md" />
                  </td>
                  <td className="px-5 py-3.5">
                    <Skeleton className="h-6 w-18 rounded-full" />
                  </td>
                  <td className="px-5 py-3.5">
                    <Skeleton className="h-3.5 w-32 rounded-md" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Admin Team Attendance Overview Skeleton */}
      {isAdmin && (
        <section className="overflow-hidden rounded-2xl border border-(--border-color) bg-(--bg-surface)">
          <div className="flex flex-col justify-between gap-3 border-b border-(--border-color) p-4 sm:flex-row sm:items-center sm:px-6">
            <div className="flex items-center gap-3">
              <Skeleton className="size-10 shrink-0 rounded-xl" />
              <div className="space-y-2">
                <Skeleton className="h-5 w-48 rounded-md" />
                <Skeleton className="h-3.5 w-56 rounded-md" />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Skeleton className="h-9 w-40 rounded-xl" />
              <Skeleton className="h-9 w-36 rounded-xl" />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-150 border-collapse text-left">
              <thead>
                <tr className="bg-(--table-header-bg)">
                  {[1, 2, 3, 4, 5, 6].map((col) => (
                    <th key={col} scope="col" className="px-5 py-3.5">
                      <Skeleton className="h-3 w-16 rounded-sm" />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-(--row-border)">
                {HISTORY_ROWS.map((row) => (
                  <tr key={row}>
                    <td className="px-5 py-3.5">
                      <div className="space-y-1.5">
                        <Skeleton className="h-4 w-32 rounded-md" />
                        <Skeleton className="h-3 w-44 rounded-md" />
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <Skeleton className="h-3.5 w-20 rounded-md" />
                    </td>
                    <td className="px-5 py-3.5">
                      <Skeleton className="h-4 w-16 rounded-md" />
                    </td>
                    <td className="px-5 py-3.5">
                      <Skeleton className="h-4 w-16 rounded-md" />
                    </td>
                    <td className="px-5 py-3.5">
                      <Skeleton className="h-4 w-14 rounded-md" />
                    </td>
                    <td className="px-5 py-3.5">
                      <Skeleton className="h-6 w-18 rounded-full" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </main>
  );
};

export default memo(AttendanceSkeleton);
