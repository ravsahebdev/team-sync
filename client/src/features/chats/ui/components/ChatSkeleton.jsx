import { memo } from "react";
import PageHeaderSkeleton from "../../../../shared/ui/components/skeleton/PageHeaderSkeleton";
import Skeleton from "../../../../shared/ui/components/skeleton/Skeleton";

const CONVERSATION_ROWS = [1, 2, 3, 4];

const ChatSkeleton = () => {
  return (
    <main
      aria-busy="true"
      aria-label="Loading messages"
      className="space-y-4 sm:space-y-5 pb-4 sm:pb-6"
    >
      {/* Shared Page Header Skeleton (with New Chat action) */}
      <PageHeaderSkeleton showAction />

      {/* Split Chat Workspace Skeleton */}
      <div className="flex flex-col overflow-hidden rounded-xl sm:rounded-2xl border border-(--border-color) bg-(--bg-surface) min-[900px]:h-[calc(100vh-12.5rem)] min-[900px]:min-h-130 min-[900px]:max-h-185 min-[900px]:flex-row">
        {/* Left Conversation Sidebar Skeleton */}
        <aside className="border-b border-(--border-color) p-3.5 sm:p-4 min-[900px]:w-84 xl:w-88 min-[900px]:shrink-0 min-[900px]:border-b-0 min-[900px]:border-r">
          <Skeleton className="mb-3 h-10.5 w-full rounded-xl" />

          {/* Filter Pills + New Chat Circle Skeleton */}
          <div className="mb-4 flex items-center gap-2">
            <Skeleton className="h-8.5 w-14 rounded-full" />
            <Skeleton className="h-8.5 w-20 rounded-full" />
            <Skeleton className="h-8.5 w-20 rounded-full" />
            <Skeleton className="ml-auto size-8.5 shrink-0 rounded-full" />
          </div>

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
                    <Skeleton className="h-3 w-12 rounded-sm" />
                  </div>
                  <Skeleton className="h-3 w-4/5 rounded-md" />
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Right Chat Window Skeleton */}
        <section className="hidden min-h-115 flex-1 flex-col min-[900px]:flex">
          {/* Header */}
          <div className="flex items-center justify-between gap-3 border-b border-(--border-color) px-5 py-3.5">
            <div className="flex items-center gap-3">
              <Skeleton className="size-10 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-36 rounded-md" />
                <Skeleton className="h-3 w-20 rounded-md" />
              </div>
            </div>
            <Skeleton className="size-9 rounded-full" />
          </div>

          {/* Center Body */}
          <div className="flex flex-1 flex-col justify-center gap-4 px-5 py-6">
            <div className="flex justify-end">
              <Skeleton className="h-16 w-2/3 max-w-md rounded-2xl" />
            </div>
            <div className="flex justify-start">
              <Skeleton className="h-20 w-2/3 max-w-md rounded-2xl" />
            </div>
          </div>

          {/* Composer */}
          <div className="flex items-center gap-2.5 border-t border-(--border-color) px-5 py-3.5">
            <Skeleton className="h-11 flex-1 rounded-xl" />
            <Skeleton className="size-11 shrink-0 rounded-xl" />
          </div>
        </section>
      </div>
    </main>
  );
};

export default memo(ChatSkeleton);
