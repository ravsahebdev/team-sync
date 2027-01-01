import { useState } from "react";
import { ClipboardList } from "lucide-react";
import KanbanCard from "./KanbanCard";

const KanbanColumn = ({
  board = {},
  status,
  title,
  color,
  tasks = [],
  previousStatus,
  nextStatus,
  onTaskMove,
  isUpdating = false,
}) => {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragOver(false);

    if (isUpdating) return;

    const taskId = event.dataTransfer.getData("text/plain");
    if (!taskId) return;

    const allTasks = Object.values(board).flatMap((columnTasks) =>
      Array.isArray(columnTasks) ? columnTasks : [],
    );
    const draggedTask = allTasks.find((task) => task?._id === taskId);

    if (!draggedTask || draggedTask.status === status) return;

    onTaskMove?.(draggedTask, status);
  };

  const handleDragLeave = (event) => {
    // Ignore transitions between children inside the same column.
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsDragOver(false);
    }
  };

  return (
    <section
      className={`flex min-h-120 flex-col overflow-hidden rounded-2xl border bg-(--bg-primary) transition-colors duration-150 ${
        isDragOver
          ? "border-(--primary-button-bg) ring-2 ring-(--primary-button-bg)/20"
          : "border-(--border-color)"
      }`}
      onDragEnter={(event) => {
        event.preventDefault();
        if (!isUpdating) setIsDragOver(true);
      }}
      onDragOver={(event) => event.preventDefault()}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <header className="flex items-center justify-between border-b border-(--border-color) px-5 py-5">
        <div className="flex items-center gap-3">
          <span className={`h-3.5 w-3.5 rounded-full ${color}`} />
          <h2 className="text-base font-bold text-(--text-primary)">{title}</h2>
        </div>
        <span className="flex h-7 min-w-7 items-center justify-center rounded-lg bg-(--bg-hover) px-2 text-sm font-semibold text-(--text-secondary)">
          {tasks.length}
        </span>
      </header>

      <div className="flex flex-1 flex-col gap-4 p-3.5 xl:p-4">
        {tasks.length > 0 ? (
          tasks.map((task) => (
            <KanbanCard
              key={task._id}
              task={task}
              isUpdating={isUpdating}
              canMoveLeft={!!previousStatus}
              canMoveRight={!!nextStatus}
              onMoveLeft={() => onTaskMove?.(task, previousStatus)}
              onMoveRight={() => onTaskMove?.(task, nextStatus)}
              onDragStart={(event) => {
                event.dataTransfer.effectAllowed = "move";
                event.dataTransfer.setData("text/plain", task._id);
              }}
              onDragEnd={() => setIsDragOver(false)}
            />
          ))
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-(--border-color) px-4 py-12 text-center">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-(--bg-hover)">
              <ClipboardList size={23} className="text-(--text-muted)" />
            </div>
            <p className="text-sm font-semibold text-(--text-secondary)">
              No tasks yet
            </p>
            <p className="mt-1 text-xs text-(--text-muted)">
              Drop a task here or create a new one.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default KanbanColumn;
