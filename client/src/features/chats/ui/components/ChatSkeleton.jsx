import { memo } from "react";
import PageHeaderSkeleton from "../../../../shared/ui/components/skeleton/PageHeaderSkeleton";
import Skeleton from "../../../../shared/ui/components/skeleton/Skeleton";

const CATEGORY_CARDS = [0, 1, 2];
const CONVERSATION_ROWS = [1, 2, 3, 4];

const ChatSkeleton = () => {
  return (
    <main
      aria-busy="true"
      aria-label="Loading messages"
      className="space-y-4 sm:space-y-5.5 pb-6 sm:pb-8"
    >
      {/* Shared Page Header Skeleton (with New Chat action) */}
      <PageHeaderSkeleton showAction />

      {/* 3 Category Filter Cards Skeleton */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:gap-4">
        {CATEGORY_CARDS.map((index) => (
          <div
            key={index}
            className={`flex min-h-16 sm:min-h-18 items-center gap-3 xl:gap-4 rounded-xl sm:rounded-2xl border border-(--border-color) bg-(--bg-surface) p-3.5 xl:p-4 ${
              index === 0 ? "sm:col-span-2 lg:col-span-1" : ""
            }`}
          >
            <Skeleton className="size-10 xl:size-11.5 shrink-0 rounded-xl" />

            <div className="min-w-0 flex-1 space-y-2">
              <Skeleton className="h-4 w-32 rounded-md" />
              <Skeleton className="h-3 w-40 rounded-md" />
            </div>

            <Skeleton className="size-8 xl:size-8.25 shrink-0 rounded-lg" />
          </div>
        ))}
      </div>

      {/* Chat Workspace Split Container Skeleton */}
      <div className="flex flex-col overflow-hidden rounded-xl sm:rounded-2xl border border-(--border-color) bg-(--bg-surface) lg:flex-row">
        {/* Left Conversation Sidebar Skeleton */}
        <aside className="border-b border-(--border-color) p-3.5 sm:p-5 lg:w-85 lg:shrink-0 lg:border-b-0 lg:border-r">
          <div className="mb-3 flex items-center justify-between gap-2">
            <Skeleton className="h-3.5 w-36 rounded-sm" />
            <Skeleton className="h-6 w-14 rounded-lg" />
          </div>

          <Skeleton className="mb-3 h-10.5 w-full rounded-xl" />

          <div className="space-y-2">
            {CONVERSATION_ROWS.map((row) => (
              <div
                key={row}
                className="flex items-center gap-3 rounded-xl border border-(--border-color)/40 bg-(--bg-main) p-3"
              >
                <Skeleton className="size-10 shrink-0 rounded-full" />
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <Skeleton className="h-3.5 w-28 rounded-md" />
                    <Skeleton className="h-3 w-10 rounded-sm" />
                  </div>
                  <Skeleton className="h-3 w-4/5 rounded-md" />
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Right Chat Window Placeholder Skeleton */}
        <section className="hidden min-h-105 flex-1 flex-col items-center justify-center px-5 py-12 lg:flex">
          <Skeleton className="mb-4 size-16 rounded-2xl" />
          <Skeleton className="h-5 w-44 rounded-md" />
          <Skeleton className="mt-2.5 h-3.5 w-72 rounded-md" />
          <Skeleton className="mt-1.5 h-3.5 w-52 rounded-md" />
          <Skeleton className="mt-5 h-10 w-44 rounded-xl" />
        </section>
      </div>

      {/* Footer Information Strip Skeleton */}
      <div className="flex flex-col gap-3 rounded-xl border border-(--border-color) bg-(--bg-surface) p-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-4">
        <div className="flex min-w-0 items-center gap-3">
          <Skeleton className="size-10 shrink-0 rounded-xl" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-40 rounded-md" />
            <Skeleton className="h-3 w-64 max-w-full rounded-md" />
          </div>
        </div>

        <Skeleton className="h-4 w-44 shrink-0 rounded-md" />
      </div>
    </main>
  );
};

export default memo(ChatSkeleton);
