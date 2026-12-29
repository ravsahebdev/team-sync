import { AlertCircle, LoaderCircle } from "lucide-react";
import KanbanColumn from "./KanbanColumn";
import KanbanBoardSkeleton from "../taskSkeleton/KanbanBoardSkeleton";
import ErrorState from "../../../../../../shared/ui/components/error-handling/ErrorState";
import { getErrorMessage } from "../../../utils/getErrorMessage";

const columns = [
  {
    id: "todo",
    status: "todo",
    title: "To Do",
    color: "bg-slate-400",
    previousStatus: null,
    nextStatus: "in-progress",
  },
  {
    id: "inProgress",
    status: "in-progress",
    title: "In Progress",
    color: "bg-amber-400",
    previousStatus: "todo",
    nextStatus: "completed",
  },
  {
    id: "completed",
    status: "completed",
    title: "Completed",
    color: "bg-green-500",
    previousStatus: "in-progress",
    nextStatus: null,
  },
];

const KanbanBoard = ({
  board = {},
  isUpdating = false,
  updateError,
  onTaskMove,
  isKanbanPending = false,
  isError = false,
  error,
  onRetry,
  isRetrying = false,
}) => {
  if (isKanbanPending) {
    return <KanbanBoardSkeleton />;
  }

  if (isError || error) {
    return (
      <ErrorState error={error} onRetry={onRetry} isRetrying={isRetrying} />
    );
  }

  return (
    <div className="p-3.5 xl:p-5">
      {updateError && (
        <div
          className="mb-4 flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-500"
          role="alert"
        >
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <div>
            <p className="font-semibold">Task status could not be updated.</p>
            <p className="mt-0.5">{getErrorMessage(updateError)}</p>
          </div>
        </div>
      )}

      {isUpdating && (
        <div
          className="mb-4 flex items-center gap-2 text-xs text-(--text-secondary)"
          role="status"
        >
          <LoaderCircle size={15} className="animate-spin" />
          Updating task and refreshing the board...
        </div>
      )}

      <div className="grid xl:min-w-212.5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 xl:gap-5">
        {columns.map((column) => (
          <KanbanColumn
            key={column.id}
            board={board}
            status={column.status}
            title={column.title}
            color={column.color}
            tasks={Array.isArray(board[column.id]) ? board[column.id] : []}
            previousStatus={column.previousStatus}
            nextStatus={column.nextStatus}
            onTaskMove={onTaskMove}
            isUpdating={isUpdating}
          />
        ))}
      </div>
    </div>
  );
};

export default KanbanBoard;
