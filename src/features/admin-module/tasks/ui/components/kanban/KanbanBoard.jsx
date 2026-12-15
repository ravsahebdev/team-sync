import KanbanColumn from "./KanbanColumn";

const columns = [
  {
    id: "todo",
    status: "todo",
    title: "To Do",
    description: "Tasks waiting to be started",
    color: "bg-slate-400",
    previousStatus: null,
    nextStatus: "in-progress",
  },
  {
    id: "inProgress",
    status: "in-progress",
    title: "In Progress",
    description: "Tasks currently being worked on",
    color: "bg-amber-400",
    previousStatus: "todo",
    nextStatus: "completed",
  },
  {
    id: "completed",
    status: "completed",
    title: "Completed",
    description: "Finished tasks",
    color: "bg-green-500",
    previousStatus: "in-progress",
    nextStatus: null,
  },
];
const KanbanBoard = ({ board = {}, onTaskMove }) => {
  return (
    <div className="overflow-x-auto p-4">
      <div className="grid min-w-212.5 grid-cols-3 gap-5">
        {columns.map((column) => {
          const tasks = board[column.id] || [];

          return (
            <KanbanColumn
              key={column.id}
              board={board}
              status={column.status}
              title={column.title}
              description={column.description}
              color={column.color}
              tasks={tasks}
              previousStatus={column.previousStatus}
              nextStatus={column.nextStatus}
              onTaskMove={onTaskMove}
            />
          );
        })}
      </div>
    </div>
  );
};

export default KanbanBoard;
