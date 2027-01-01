import SearchInput from "../../../../../../shared/ui/components/SearchInput";
import TaskFilterBar from "./TaskFilterBar";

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
    <div className="flex flex-col gap-4 p-3 sm:p-5 md:p-6">
      <SearchInput
        searchValue={search}
        onChangeHandler={setSearch}
        Inputplaceholder="Search by task..."
        variant="gray"
      />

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
