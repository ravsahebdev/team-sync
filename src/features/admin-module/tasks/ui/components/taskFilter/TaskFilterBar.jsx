import TaskFilters from "./TaskFilters";

const TaskFilterBar = ({
  priority,
  setPriority,
  status,
  setStatus,
  assignedTo,
  setAssignedTo,
  employees,
}) => {
  return (
    <div className="flex justify-between">
      <TaskFilters
        priority={priority}
        setPriority={setPriority}
        status={status}
        setStatus={setStatus}
        assignedTo={assignedTo}
        setAssignedTo={setAssignedTo}
        employees={employees}
      />
    </div>
  );
};

export default TaskFilterBar;
