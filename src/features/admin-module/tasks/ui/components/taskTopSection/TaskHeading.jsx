import { Plus } from "lucide-react";

import TaskViewToggle from "./TaskViewToggle";
import ActionButton from "../../../../../../shared/ui/components/buttons/ActionButton";

const TaskHeading = ({ onCreateTask, activeView, onViewChange }) => {
  return (
    <div className="flex flex-col justify-between px-1 gap-4 sm:flex-row sm:items-center">
      {/* Heading */}
      <div>
        <h1 className="text-[2.1rem] font-semibold text-(--text-primary)">
          Task Management
        </h1>

        <p className="text-(--text-secondary)">
          Organize, assign, and track your team's tasks efficiently.
        </p>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-3">
        <TaskViewToggle activeView={activeView} onViewChange={onViewChange} />

        <ActionButton label="Create Task" icon={Plus} onClick={onCreateTask} />
      </div>
    </div>
  );
};

export default TaskHeading;
