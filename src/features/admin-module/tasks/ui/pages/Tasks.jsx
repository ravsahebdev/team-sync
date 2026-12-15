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
import useTaskAssignees from "../../hooks/useTaskAssignees";
import useCreateTask from "../../hooks/useCreateTask";
import useKanbanTasks from "../../hooks/useKanbanTasks";
import useUpdateTaskStatus from "../../hooks/useUpdateTaskStatus";

import CreateTaskModal from "../components/createTask/CreateTaskModal";

const Tasks = () => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [activeView, setActiveView] = useState("list");

  const { data: employeeData, isLoading: isLoadingEmployees } =
    useTaskAssignees();

  const employees = employeeData?.employees ?? [];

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
  } = useTasks();

  const {
    totalTasks,
    completed,
    completionPercentage,
    inProgress,
    todo,
    highPriority,
    mediumPriority,
    lowPriority,
  } = useTaskAnalytics();

  // Kanban data
  const { board, isKanbanPending } = useKanbanTasks({
    enabled: activeView === "board",
  });

  // Status update
  const { mutate: updateTaskStatus } = useUpdateTaskStatus();

  const handleStatusChange = (task, newStatus) => {
    updateTaskStatus({
      taskId: task._id,
      status: newStatus,
    });
  };

  const handleCreateTask = () => {
    setShowCreateModal(true);
  };

  const handleCloseModal = () => {
    setShowCreateModal(false);
  };

  const {
    mutate: createTask,
    isPending: createTaskPending,
    error: createTaskError,
    reset: createTaskReset,
  } = useCreateTask();

  const handleTaskCreated = () => {
    setShowCreateModal(false);
  };

  return (
    <div className="flex flex-col gap-5.5">
      <TaskHeading
        onCreateTask={handleCreateTask}
        activeView={activeView}
        onViewChange={setActiveView}
      />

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

      <OverallProgress
        completed={completed}
        inProgress={inProgress}
        todo={todo}
      />

      <div className="overflow-hidden rounded-md border border-(--table-border)">
        {activeView === "list" ? (
          <>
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

            <TaskTable tasks={data?.tasks} isPending={isPending} />

            <Pagination pagination={data?.pagination} itemLabel="task" />
          </>
        ) : (
          <KanbanBoard
            board={board}
            isPending={isKanbanPending}
            employees={employees}
            onTaskMove={handleStatusChange}
          />
        )}
      </div>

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
