import { ClipboardList } from "lucide-react";
import KanbanCard from "./KanbanCard";

const KanbanColumn = ({
  board,
  status,
  title,
  color,
  tasks = [],
  previousStatus,
  nextStatus,
  onTaskMove,
}) => {
  return (
    <div
      className="flex min-h-120 flex-col overflow-hidden rounded-2xl border border-(--border-color) bg-(--bg-primary)"
      onDragOver={(event) => {
        event.preventDefault();
      }}
      onDrop={(e) => {
        e.preventDefault();
        const taskId = e.dataTransfer.getData("text/plain");
        const dragedTask = Object.values(board)
          .flat()
          .find((task) => task._id === taskId);

        if (dragedTask && dragedTask.status !== status) {
          onTaskMove(dragedTask, status);
        }
      }}
    >
      {/* Column Header */}
      <div className="flex items-center justify-between border-b border-(--border-color) px-5 py-5">
        <div className="flex items-center gap-3">
          <span className={`h-3.5 w-3.5 rounded-full ${color}`} />

          <h2 className="text-base font-bold text-(--text-primary)">{title}</h2>
        </div>

        <span className="flex h-7 min-w-7 items-center justify-center rounded-lg bg-(--bg-hover) px-2 text-sm font-semibold text-(--text-secondary)">
          {tasks.length}
        </span>
      </div>

      {/* Task Cards */}
      <div className="flex flex-1 flex-col gap-4 p-4">
        {tasks.length > 0 ? (
          tasks.map((task) => (
            <KanbanCard
              key={task._id}
              task={task}
              canMoveLeft={!!previousStatus}
              canMoveRight={!!nextStatus}
              onMoveLeft={() => onTaskMove?.(task, previousStatus)}
              onMoveRight={() => onTaskMove?.(task, nextStatus)}
              onDragStart={(e) => {
                e.dataTransfer.setData("text/plain", task._id);
                console.log(task._id);
              }}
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
              Tasks will appear here
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default KanbanColumn;
