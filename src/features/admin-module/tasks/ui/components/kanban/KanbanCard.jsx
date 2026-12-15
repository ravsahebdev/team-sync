import {
  CalendarDays,
  GripVertical,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { TaskPriorityBadge, AssigneeAvatar } from "./TaskBadges";

const formatDueDate = (date) => {
  if (!date) return "No due date";

  const parsedDate = new Date(date);
  if (Number.isNaN(parsedDate.getTime())) return "Invalid due date";

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const KanbanCard = ({
  task,
  onMoveLeft,
  onMoveRight,
  canMoveLeft = false,
  canMoveRight = false,
  onDragStart,
  onDragEnd,
  isUpdating = false,
}) => {
  const assignee = task.assignedTo;

  return (
    <article
      className={`group rounded-2xl border border-(--border-color) bg-(--bg-surface) p-4 transition-all duration-200 hover:border-(--primary-button-bg)/50 hover:shadow-lg ${
        isUpdating ? "cursor-wait opacity-70" : "cursor-grab active:cursor-grabbing"
      }`}
      draggable={!isUpdating}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      aria-label={`Task: ${task.title}`}
    >
      <div className="mb-4 flex items-start gap-3">
        <GripVertical
          size={19}
          className="mt-0.5 shrink-0 text-(--text-muted) opacity-60 transition group-hover:opacity-100"
          aria-hidden="true"
        />
        <h3 className="min-w-0 flex-1 text-sm font-semibold leading-6 text-(--text-primary)">
          {task.title || "Untitled task"}
        </h3>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <TaskPriorityBadge priority={task.priority} />
        <div className="flex items-center gap-2 text-xs text-(--text-secondary)">
          <CalendarDays size={17} className="shrink-0" aria-hidden="true" />
          <span>{formatDueDate(task.dueDate)}</span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-(--border-color) pt-4">
        <div className="flex min-w-0 items-center gap-3">
          <AssigneeAvatar name={assignee?.name} />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-(--text-primary)">
              {assignee?.name || "Unassigned"}
            </p>
            {assignee?.email && (
              <p className="truncate text-xs text-(--text-muted)">
                {assignee.email}
              </p>
            )}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {canMoveLeft && (
            <button
              type="button"
              onClick={onMoveLeft}
              disabled={isUpdating}
              aria-label="Move task to previous status"
              title="Move to previous status"
              className="rounded-lg p-1.5 text-(--text-secondary) transition hover:bg-(--bg-hover) hover:text-(--primary-button-bg) disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={19} />
            </button>
          )}
          {canMoveRight && (
            <button
              type="button"
              onClick={onMoveRight}
              disabled={isUpdating}
              aria-label="Move task to next status"
              title="Move to next status"
              className="rounded-lg p-1.5 text-(--text-secondary) transition hover:bg-(--bg-hover) hover:text-(--primary-button-bg) disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={19} />
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

export default KanbanCard;
