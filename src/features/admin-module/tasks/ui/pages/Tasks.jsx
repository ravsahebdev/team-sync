import { useState } from "react";
import TaskHeading from "../components/TaskHeading";
import CreateTaskModal from "../components/CreateTaskModal";
import TaskStats from "../components/TaskStats";
import OverallProgress from "../components/OverallProgress";

const Tasks = () => {
  const [showCreateModal, setShowCreateModal] = useState(false);

  const handleCreateTask = () => {
    setShowCreateModal(true);
  };

  const handleCloseModal = () => {
    setShowCreateModal(false);
  };

  return (
    <div className="flex flex-col gap-5.5">
      <TaskHeading onCreateTask={handleCreateTask} />

      {showCreateModal && <CreateTaskModal onClose={handleCloseModal} />}

      <TaskStats />
      <OverallProgress completed={0} inProgress={0} todo={1} />
    </div>
  );
};

export default Tasks;
