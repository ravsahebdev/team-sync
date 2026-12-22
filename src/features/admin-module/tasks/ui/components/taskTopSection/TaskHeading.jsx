import { Plus } from "lucide-react";

import TaskViewToggle from "./TaskViewToggle";
import ActionButton from "../../../../../../shared/ui/components/buttons/ActionButton";

const TaskHeading = ({ onCreateTask, activeView, onViewChange }) => {
  return (
    <div className="h-auto flex flex-col justify-between gap-4 md:flex-row md:items-center sm:px-[clamp(4px,1vw,8px)]">
      {/* Heading */}
      <div>
        <h1 className="text-[clamp(1rem,7.5vmin,2.1rem)]  font-semibold text-(--text-primary)">
          Task Management
        </h1>

        <p className="text-(--text-secondary) text-sm sm:text-base">
          Organize, assign, and track your team's tasks efficiently.
        </p>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center  gap-3 md:flex-nowrap">
        <TaskViewToggle activeView={activeView} onViewChange={onViewChange} />

        <ActionButton label="Create Task" icon={Plus} onClick={onCreateTask} />
      </div>
    </div>
  );
};

export default TaskHeading;
