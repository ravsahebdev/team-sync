import { useState } from "react";

import TaskStats from "../components/taskTopSection/TaskStats";
import TaskHeading from "../components/taskTopSection/TaskHeading";
import OverallProgress from "../components/taskTopSection/OverallProgress";
import TaskTable from "../components/taskTable/TaskTable";
import KanbanBoard from "../components/kanban/KanbanBoard";

import Pagination from "../../../../../shared/ui/components/pagination/Pagination";
import TaskToolbar from "../components/taskFilter/TaskToolbar";

import useTasks from "../../hooks/useTasks";
import useTaskAnalytics from "../../hooks/useTaskAnalytics";
import useCreateTask from "../../hooks/useCreateTask";
import useAllEmployees from "../../../employees/hooks/useAllEmployees";
import useKanbanTasks from "../../hooks/useKanbanTasks";
import useUpdateTaskStatus from "../../hooks/useUpdateTaskStatus";

import CreateTaskModal from "../components/createTask/CreateTaskModal";
import TaskSkeleton from "../components/taskSkeleton/TaskSkeleton";
import KanbanBoardSkeleton from "../components/taskSkeleton/KanbanBoardSkeleton";
import TaskTableSkeleton from "../components/taskSkeleton/TaskTableSkeleton";

const Tasks = () => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [activeView, setActiveView] = useState("list");

  // Employees
  const { data: employeeData, isLoading: isLoadingEmployees } =
    useAllEmployees();

  const employees = employeeData?.employees ?? [];

  // Task List
  const {
    data,
    isPending,
    search,
    setSearch,
    priority,
    setPriority,
    status,
    setStatus,
    assignedTo,
    setAssignedTo,
    handlePageChange,
  } = useTasks();

  // Task Analytics
  const {
    totalTasks,
    completed,
    completionPercentage,
    inProgress,
    todo,
    highPriority,
    mediumPriority,
    lowPriority,
    taskAnalyticsPending,
  } = useTaskAnalytics();

  // Kanban Board
  const { board, isKanbanPending, kanbanError, isKanbanError, refetchKanban } =
    useKanbanTasks({
      enabled: activeView === "board",
    });

  // Update Task Status
  const {
    mutate: updateTaskStatus,
    isPending: isStatusUpdating,
    error: statusUpdateError,
    reset: resetStatusUpdate,
  } = useUpdateTaskStatus();

  const handleStatusChange = (task, newStatus) => {
    if (
      !task?._id ||
      !newStatus ||
      task.status === newStatus ||
      isStatusUpdating
    ) {
      return;
    }

    resetStatusUpdate();

    updateTaskStatus({
      taskId: task._id,
      status: newStatus,
    });
  };

  // Create Task Modal
  const handleCreateTask = () => setShowCreateModal(true);
  const handleCloseModal = () => setShowCreateModal(false);

  const {
    mutate: createTask,
    isPending: createTaskPending,
    error: createTaskError,
    reset: createTaskReset,
  } = useCreateTask();

  const handleTaskCreated = () => setShowCreateModal(false);

  // Initial List Page Loading
  if (activeView === "list" && (taskAnalyticsPending || isPending)) {
    return <TaskSkeleton />;
  }

  return (
    <div className="flex flex-col gap-4 sm:gap-5.5">
      {/* Page Heading */}
      <TaskHeading
        onCreateTask={handleCreateTask}
        activeView={activeView}
        onViewChange={setActiveView}
      />

      {/* Task Statistics */}
      <TaskStats
        total={totalTasks}
        completed={completed}
        inProgress={inProgress}
        todo={todo}
        highPriority={highPriority}
        mediumPriority={mediumPriority}
        lowPriority={lowPriority}
        completionPercentage={completionPercentage}
      />

      {/* Overall Progress */}
      <OverallProgress
        completed={completed}
        inProgress={inProgress}
        todo={todo}
      />

      {/* List / Board Content */}
      <div className="overflow-hidden rounded-md border border-(--table-border)">
        {activeView === "list" ? (
          <>
            {/* Task Filters */}
            <TaskToolbar
              search={search}
              setSearch={setSearch}
              priority={priority}
              setPriority={setPriority}
              status={status}
              setStatus={setStatus}
              assignedTo={assignedTo}
              setAssignedTo={setAssignedTo}
              employees={employees}
            />

            {/* Task Table */}
            {isPending ? (
              <TaskTableSkeleton />
            ) : (
              <>
                <TaskTable tasks={data?.tasks} />

                <Pagination
                  pagination={data?.pagination}
                  handlePageChange={handlePageChange}
                  itemLabel="task"
                />
              </>
            )}
          </>
        ) : isKanbanPending ? (
          /* Only Kanban Content Loading */
          <KanbanBoardSkeleton />
        ) : (
          <KanbanBoard
            board={board}
            isPending={false}
            isError={isKanbanError}
            error={kanbanError}
            onRetry={refetchKanban}
            isUpdating={isStatusUpdating}
            updateError={statusUpdateError}
            onTaskMove={handleStatusChange}
          />
        )}
      </div>

      {/* Create Task Modal */}
      {showCreateModal && (
        <CreateTaskModal
          employees={employees}
          isLoadingEmployees={isLoadingEmployees}
          createTask={{
            mutate: createTask,
            isPending: createTaskPending,
            isError: !!createTaskError,
            error: createTaskError,
            reset: createTaskReset,
          }}
          onClose={handleCloseModal}
          onCreated={handleTaskCreated}
        />
      )}
    </div>
  );
};

export default Tasks;
