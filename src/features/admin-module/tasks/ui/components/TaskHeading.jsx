import { Plus } from "lucide-react";
import PageHeader from "../../../../../shared/ui/components/PageHeader";

const TaskHeading = ({ onCreateTask }) => {
  return (
    <PageHeader
      heading="Task Management"
      subtitle="Organize, assign, and track your team's tasks efficiently."
      actionLabel="Create Task"
      actionIcon={Plus }
      onAction={onCreateTask}
    />
  );
};

export default TaskHeading;
