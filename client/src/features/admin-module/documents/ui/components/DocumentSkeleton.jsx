import { memo } from "react";

import StatsGrid from "../../../../../shared/ui/components/cards/StatsGrid";
import PageHeaderSkeleton from "../../../../../shared/ui/components/skeleton/PageHeaderSkeleton";
import StatsCardSkeleton from "../../../../../shared/ui/components/skeleton/StatsCardSkeleton";
import Skeleton from "../../../../../shared/ui/components/skeleton/Skeleton";

const STAT_CARDS = [0, 1, 2, 3];
const DOCUMENT_ROWS = [1, 2, 3];

const DocumentSkeleton = () => {
  return (
    <main
      aria-busy="true"
      aria-label="Loading documents"
      className="space-y-4 sm:space-y-5.5 pb-6 sm:pb-8"
    >
      {/* Shared Page Header Skeleton */}
      <PageHeaderSkeleton showAction />

      {/* Top 4 Document Stats Cards Skeleton */}
      <StatsGrid>
        {STAT_CARDS.map((index) => (
          <StatsCardSkeleton key={index} />
        ))}
      </StatsGrid>

      {/* Document Categories Section Skeleton */}
      <section className="rounded-xl sm:rounded-2xl border border-(--border-color) bg-(--bg-surface) p-3.5 sm:p-5">
        <div className="mb-4 sm:mb-5 flex flex-col justify-between gap-2.5 sm:flex-row sm:items-center sm:gap-4">
          <div className="min-w-0 space-y-2">
            <Skeleton className="h-5 w-44 rounded-md" />
            <Skeleton className="h-3.5 w-60 max-w-full rounded-md" />
          </div>

          <Skeleton className="h-7 w-32 shrink-0 rounded-full" />
        </div>

        <StatsGrid className="lg:px-0">
          {STAT_CARDS.map((index) => (
            <div key={index} className="[&>div]:bg-(--bg-main)">
              <StatsCardSkeleton />
            </div>
          ))}
        </StatsGrid>
      </section>

      {/* Workspace Documents List Skeleton */}
      <section className="rounded-xl sm:rounded-2xl border border-(--border-color) bg-(--bg-surface) p-3.5 sm:p-5">
        <div className="mb-4 sm:mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="min-w-0 space-y-2">
            <Skeleton className="h-5 w-44 rounded-md" />
            <Skeleton className="h-3.5 w-64 max-w-full rounded-md" />
          </div>

          <Skeleton className="h-10.5 w-full rounded-xl sm:max-w-xs" />
        </div>

        <ul className="divide-y divide-(--border-color)/60 rounded-xl border border-(--border-color) bg-(--bg-main)">
          {DOCUMENT_ROWS.map((row) => (
            <li
              key={row}
              className="flex flex-col justify-between gap-3 p-3.5 sm:flex-row sm:items-center sm:p-4"
            >
              <div className="flex min-w-0 flex-1 items-start gap-3">
                <Skeleton className="size-10 shrink-0 rounded-xl" />

                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex items-center gap-2">
                    <Skeleton className="h-4 w-44 rounded-md" />
                    <Skeleton className="h-4.5 w-14 rounded-full" />
                  </div>
                  <Skeleton className="h-3 w-3/4 max-w-sm rounded-md" />
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <Skeleton className="h-9 w-24 rounded-lg" />
                <Skeleton className="size-9 rounded-lg" />
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Footer Information Strip Skeleton */}
      <div className="flex flex-col gap-3 rounded-xl border border-(--border-color) bg-(--bg-surface) p-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-4">
        <div className="flex min-w-0 items-center gap-3">
          <Skeleton className="size-10 shrink-0 rounded-xl" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-48 rounded-md" />
            <Skeleton className="h-3 w-64 max-w-full rounded-md" />
          </div>
        </div>

        <Skeleton className="h-4 w-32 shrink-0 rounded-md" />
      </div>
    </main>
  );
};

export default memo(DocumentSkeleton);
