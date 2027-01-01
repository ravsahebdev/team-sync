import { memo } from "react";
import KanbanCardSkeleton from "./KanbanCardSkeleton";

const columns = [
  { id: "todo", title: "To Do", color: "bg-slate-400", cards: 3 },
  { id: "inProgress", title: "In Progress", color: "bg-amber-400", cards: 3 },
  { id: "completed", title: "Completed", color: "bg-green-500", cards: 2 },
];

const KanbanBoardSkeleton = () => {
  return (
    <div className="p-3.5 xl:p-5 animate-pulse">
      <div className="grid xl:min-w-212.5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 xl:gap-5">
        {columns.map((column) => (
          <section
            key={column.id}
            className="flex min-h-120 flex-col overflow-hidden rounded-2xl border border-(--border-color) bg-(--bg-primary)"
          >
            {/* Column Header */}
            <header className="flex items-center justify-between border-b border-(--border-color) px-5 py-5">
              <div className="flex items-center gap-3">
                <span className={`h-3.5 w-3.5 rounded-full ${column.color}`} />
                <div className="skeleton-shimmer h-5 w-24 rounded-md" />
              </div>

              <div className="skeleton-shimmer h-7 w-7 rounded-lg" />
            </header>

            {/* Cards */}
            <div className="flex flex-1 flex-col gap-4 p-4">
              {Array.from({ length: column.cards }).map((_, index) => (
                <KanbanCardSkeleton key={index} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default memo(KanbanBoardSkeleton);
