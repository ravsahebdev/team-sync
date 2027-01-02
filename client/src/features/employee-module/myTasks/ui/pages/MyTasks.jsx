import {
  CalendarClock,
  CheckCircle2,
  CircleDashed,
  ClipboardList,
  Clock,
  Inbox,
  RefreshCw,
  RotateCcw,
} from "lucide-react";

import PageHeader from "../../../../../shared/ui/components/PageHeader";
import SearchInput from "../../../../../shared/ui/components/SearchInput";
import useMyTasks from "../../hooks/useMyTasks";

const PRIORITY_STYLES = {
  high: "bg-red-500/15 text-red-400 border-red-500/25",
  medium: "bg-amber-500/15 text-amber-400 border-amber-500/25",
  low: "bg-emerald-500/15 text-emerald-400 border-emerald-500/25",
};

const STATUS_LABELS = {
  todo: "To Do",
  "in-progress": "In Progress",
  completed: "Completed",
};

const formatDueDate = (dueDate) => {
  if (!dueDate) return { label: "No due date", overdue: false };
  const date = new Date(dueDate);
  if (Number.isNaN(date.getTime())) {
    return { label: "No due date", overdue: false };
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const overdue = date < today;
  return {
    label: date.toLocaleDateString(undefined, {
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
    overdue,
  };
};

const MyTasks = () => {
  const {
    tasks,
    pagination,
    stats,
    search,
    setSearch,
    status,
    setStatus,
    priority,
    setPriority,
    page,
    setPage,
    hasActiveFilters,
    resetFilters,
    isLoading,
    isFetching,
    isError,
    refetch,
    updatingTaskId,
    handleStatusChange,
  } = useMyTasks();

  const statCards = [
    {
      label: "Total Assigned",
      value: stats.total,
      icon: ClipboardList,
    },
    {
      label: "To Do",
      value: stats.todo,
      icon: CircleDashed,
    },
    {
      label: "In Progress",
      value: stats.inProgress,
      icon: Clock,
    },
    {
      label: "Completed",
      value: stats.completed,
      icon: CheckCircle2,
    },
  ];

  return (
    <main className="w-full space-y-4 sm:space-y-5.5 pb-8">
      <PageHeader
        heading="My Tasks"
        subtitle="Track your assigned deliverables and keep your task status up to date."
      />

      {/* Stats */}
      <section className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="flex items-center justify-between gap-3 rounded-2xl border border-(--border-color) bg-(--bg-surface) p-4 sm:p-5"
            >
              <div>
                <p className="text-xs font-medium text-(--text-muted)">
                  {card.label}
                </p>
                <p className="mt-1.5 text-2xl font-bold text-(--text-primary) tabular-nums">
                  {card.value}
                </p>
              </div>
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-(--tertiary)/10 text-(--tertiary)">
                <Icon size={20} aria-hidden="true" />
              </div>
            </div>
          );
        })}
      </section>

      {/* Toolbar */}
      <section className="flex flex-col gap-3 rounded-2xl border border-(--border-color) bg-(--bg-surface) p-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div className="w-full sm:max-w-xs">
          <SearchInput
            Inputplaceholder="Search my tasks..."
            ariaLabel="Search my tasks"
            searchValue={search}
            onChangeHandler={setSearch}
            variant="full"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Filter tasks by status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="min-h-10 cursor-pointer rounded-xl border border-(--border-color) bg-(--bg-main) px-3 text-xs font-medium text-(--text-primary) outline-none focus:border-(--tertiary) sm:text-sm"
          >
            <option value="">All Status</option>
            <option value="todo">To Do</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>

          <select
            aria-label="Filter tasks by priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="min-h-10 cursor-pointer rounded-xl border border-(--border-color) bg-(--bg-main) px-3 text-xs font-medium text-(--text-primary) outline-none focus:border-(--tertiary) sm:text-sm"
          >
            <option value="">All Priority</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-(--border-color) bg-(--bg-main) px-3 text-xs font-medium text-(--text-secondary) transition hover:bg-(--bg-hover) hover:text-(--text-primary)"
            >
              <RotateCcw size={14} aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </section>

      {/* Task List */}
      <section className="overflow-hidden rounded-2xl border border-(--border-color) bg-(--bg-surface)">
        <div className="flex items-center justify-between border-b border-(--border-color) px-4 py-3.5 sm:px-6">
          <h2 className="text-sm font-semibold text-(--text-primary) sm:text-base">
            Assigned Tasks ({pagination.total})
          </h2>
          {isFetching && !isLoading && (
            <span className="text-xs text-(--text-muted)">Refreshing...</span>
          )}
        </div>

        {isLoading ? (
          <div className="divide-y divide-(--border-color)/60">
            {[1, 2, 3].map((row) => (
              <div key={row} className="space-y-2.5 p-4 sm:p-5">
                <div className="h-4 w-52 skeleton-shimmer" />
                <div className="h-3.5 w-3/4 skeleton-shimmer" />
              </div>
            ))}
          </div>
        ) : isError ? (
          <div className="flex flex-col items-center justify-center px-4 py-14 text-center">
            <p className="text-sm font-semibold text-(--text-primary)">
              Unable to load your tasks.
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-(--border-color) bg-(--bg-main) px-4 py-2 text-xs font-medium text-(--text-primary) transition hover:bg-(--bg-hover)"
            >
              <RefreshCw size={14} aria-hidden="true" />
              <span>Retry</span>
            </button>
          </div>
        ) : tasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-4 py-14 text-center">
            <div className="flex size-14 items-center justify-center rounded-2xl border border-(--border-color) bg-(--bg-hover)">
              <Inbox size={26} className="text-(--text-muted)" />
            </div>
            <p className="mt-4 text-sm font-semibold text-(--text-primary)">
              {hasActiveFilters
                ? "No matching tasks found"
                : "No tasks assigned to you yet"}
            </p>
            <p className="mt-1 text-xs text-(--text-muted)">
              {hasActiveFilters
                ? "Try clearing or adjusting your search filters."
                : "When your admin assigns tasks, they will appear right here."}
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-(--border-color)/60">
            {tasks.map((task) => {
              const due = formatDueDate(task.dueDate);
              const isOverdue = due.overdue && task.status !== "completed";
              const isUpdating = updatingTaskId === task._id;

              return (
                <li
                  key={task._id}
                  className="flex flex-col justify-between gap-4 p-4 transition-colors hover:bg-(--row-hover-bg)/50 sm:flex-row sm:items-center sm:p-5"
                >
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-semibold text-(--text-primary) sm:text-base">
                        {task.title}
                      </h3>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                          PRIORITY_STYLES[task.priority] ||
                          "border-(--border-color) bg-(--bg-hover) text-(--text-secondary)"
                        }`}
                      >
                        {task.priority}
                      </span>
                    </div>

                    {task.description && (
                      <p className="text-xs leading-5 text-(--text-secondary) sm:text-sm">
                        {task.description}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs text-(--text-muted)">
                      <span
                        className={`inline-flex items-center gap-1.5 ${
                          isOverdue ? "font-medium text-red-400" : ""
                        }`}
                      >
                        <CalendarClock size={13} aria-hidden="true" />
                        <span>
                          {due.label}
                          {isOverdue ? " (Overdue)" : ""}
                        </span>
                      </span>

                      {task.createdBy?.name && (
                        <span>Assigned by {task.createdBy.name}</span>
                      )}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <label
                      htmlFor={`task-status-${task._id}`}
                      className="sr-only"
                    >
                      Status for {task.title}
                    </label>
                    <select
                      id={`task-status-${task._id}`}
                      value={task.status}
                      disabled={isUpdating}
                      onChange={(e) =>
                        handleStatusChange(task._id, e.target.value)
                      }
                      className="min-h-10 cursor-pointer rounded-xl border border-(--border-color) bg-(--bg-main) px-3 text-xs font-semibold text-(--text-primary) outline-none transition focus:border-(--tertiary) disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {Object.entries(STATUS_LABELS).map(([value, label]) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-(--border-color) px-4 py-3 text-xs text-(--text-muted) sm:px-6">
            <span>
              Page {page} of {pagination.totalPages}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="cursor-pointer rounded-lg border border-(--border-color) bg-(--pagination-bg) px-3 py-1.5 font-medium text-(--text-primary) transition hover:bg-(--bg-hover) disabled:cursor-not-allowed disabled:opacity-50"
              >
                Previous
              </button>
              <button
                type="button"
                disabled={page >= pagination.totalPages}
                onClick={() =>
                  setPage((p) => Math.min(pagination.totalPages, p + 1))
                }
                className="cursor-pointer rounded-lg border border-(--border-color) bg-(--pagination-bg) px-3 py-1.5 font-medium text-(--text-primary) transition hover:bg-(--bg-hover) disabled:cursor-not-allowed disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
};

export default MyTasks;
