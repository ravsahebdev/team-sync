import { Plus } from "lucide-react";

import TaskViewToggle from "./TaskViewToggle";
import ActionButton from "../../../../../../shared/ui/components/buttons/ActionButton";
import PageHeader from "../../../../../../shared/ui/components/PageHeader";

const TaskHeading = ({ onCreateTask, activeView, onViewChange }) => {
  return (
    <div className="flex flex-col justify-between md:flex-row md:items-center sm:gap-6.25 sm:h-36 md:h-20">
      {/* Heading */}
      <PageHeader
        heading="Task Management"
        subtitle="Organize, assign, and track team tasks efficiently."
        vw="full"
      />

      {/* Actions */}
      <div className="flex flex-wrap items-center  gap-3 md:flex-nowrap">
        <TaskViewToggle activeView={activeView} onViewChange={onViewChange} />

        <ActionButton label="Create Task" icon={Plus} onClick={onCreateTask} />
      </div>
    </div>
  );
};

export default TaskHeading;
