import {
  CalendarDays,
  GripVertical,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { TaskPriorityBadge, AssigneeAvatar } from "./TaskBadges";

const KanbanCard = ({
  task,
  onMoveLeft,
  onMoveRight,
  canMoveLeft = false,
  canMoveRight = false,
  onDragStart,
}) => {
  const assignee = task.assignedTo;

  const formatDueDate = (date) => {
    if (!date) return "No due date";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div
      className="group rounded-2xl border border-(--border-color) bg-(--bg-surface) p-4 transition-all duration-200 hover:border-(--primary-button-bg)/50 hover:shadow-lg"
      draggable={true}
      onDragStart={onDragStart}
    >
      {/* Drag Handle & Title */}
      <div className="mb-4 flex items-start gap-3">
        <GripVertical
          size={19}
          className="mt-0.5 shrink-0 cursor-grab text-(--text-muted) opacity-60 transition group-hover:opacity-100"
        />

        <h3 className="min-w-0 flex-1 text-sm font-semibold leading-6 text-(--text-primary)">
          {task.title}
        </h3>
      </div>

      {/* Priority & Due Date */}
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <TaskPriorityBadge priority={task.priority} />

        <div className="flex items-center gap-2 text-xs text-(--text-secondary)">
          <CalendarDays size={17} className="shrink-0" />
          <span>{formatDueDate(task.dueDate)}</span>
        </div>
      </div>

      {/* Assignee */}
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

        {/* Status Navigation */}
        <div className="flex shrink-0 items-center gap-1">
          {canMoveLeft && (
            <button
              type="button"
              onClick={onMoveLeft}
              disabled={!onMoveLeft}
              aria-label="Move task to previous status"
              className="rounded-lg p-1.5 text-(--text-secondary) transition hover:bg-(--bg-hover) hover:text-(--primary-button-bg) disabled:cursor-not-allowed"
            >
              <ChevronLeft size={19} />
            </button>
          )}

          {canMoveRight && (
            <button
              type="button"
              onClick={onMoveRight}
              disabled={!onMoveRight}
              aria-label="Move task to next status"
              className="rounded-lg p-1.5 text-(--text-secondary) transition hover:bg-(--bg-hover) hover:text-(--primary-button-bg) disabled:cursor-not-allowed"
            >
              <ChevronRight size={19} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default KanbanCard;
