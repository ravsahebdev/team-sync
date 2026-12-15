import TaskFilterBar from "./TaskFilterBar";
import TaskSearchInput from "./TaskSearchInput";

const TaskToolbar = ({
  search,
  setSearch,
  priority,
  setPriority,
  status,
  setStatus,
  assignedTo,
  setAssignedTo,
  employees,
}) => {
  return (
    <div className="flex flex-col gap-4 p-6">
      <TaskSearchInput search={search} setSearch={setSearch} />

      <TaskFilterBar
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

export default TaskToolbar;
