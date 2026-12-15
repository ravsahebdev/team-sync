const TaskTableHeader = () => {
  return (
    <thead>
      <tr className="bg-(--table-header-bg)">
        <th className="text-left py-5 pl-6">Task</th>
        <th className="text-center pr-5">Assignee</th>
        <th className="text-center">Priority</th>
        <th className="text-center">Status</th>
        <th className="text-center">Due Date</th>
        <th className="text-center">Actions</th>
      </tr>
    </thead>
  );  
};

export default TaskTableHeader;
