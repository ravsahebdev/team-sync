import { useCallback, useState } from "react";
import { Eye, UserPlus, Trash2 } from "lucide-react";

import TaskDetailsModal from "./TaskDetailsModal";
import ReassignTaskModal from "./ReassignTaskModal";

import ActionDropdown from "../../../../../../shared/ui/components/dropdown/ActionDropdown";
import DeleteConfirmModal from "../../../../../../shared/ui/components/modals/DeleteConfirmModal";

import useDeleteTask from "../../../hooks/useDeleteTask";
import useAssignTask from "../../../hooks/useAssignTask";

const TaskAction = ({ task, asCell = true }) => {
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isReassignModalOpen, setIsReassignModalOpen] = useState(false);

  const { mutate: assignTask, isPending: isAssigning } = useAssignTask();
  const { mutate: deleteTask, isPending: isDeleting } = useDeleteTask();

  const handleCloseViewModal = useCallback(() => setIsViewModalOpen(false), []);
  const handleCloseReassignModal = useCallback(
    () => setIsReassignModalOpen(false),
    [],
  );
  const handleCloseDeleteModal = useCallback(
    () => setIsDeleteModalOpen(false),
    [],
  );

  const handleDelete = () => {
    if (!task?._id || isDeleting) return;

    deleteTask(task._id, {
      onSuccess: () => {
        setIsDeleteModalOpen(false);
      },
    });
  };

  const handleAssign = (employeeId) => {
    if (!task?._id || !employeeId || isAssigning) return;

    assignTask(
      {
        taskId: task._id,
        employeeId,
      },
      {
        onSuccess: () => {
          setIsReassignModalOpen(false);
        },
      },
    );
  };

  const Wrapper = asCell ? "td" : "div";
  const wrapperClass = asCell
    ? "border-b border-(--table-border) text-center"
    : "shrink-0";

  return (
    <Wrapper className={wrapperClass}>
      <ActionDropdown
        title="Task actions"
        actions={[
          {
            label: "View",
            icon: Eye,
            onClick: () => setIsViewModalOpen(true),
          },
          {
            label: "Reassign Task",
            icon: UserPlus,
            onClick: () => setIsReassignModalOpen(true),
          },
          {
            label: "Delete",
            icon: Trash2,
            onClick: () => setIsDeleteModalOpen(true),
            danger: true,
            divider: true,
          },
        ]}
      />

      {/* View Task Modal */}
      {isViewModalOpen && (
        <TaskDetailsModal
          task={task}
          onClose={handleCloseViewModal}
        />
      )}

      {/* Reassign Task Modal */}
      {isReassignModalOpen && (
        <ReassignTaskModal
          task={task}
          isAssigning={isAssigning}
          onClose={handleCloseReassignModal}
          onAssign={handleAssign}
        />
      )}

      {/* Delete Task Confirmation */}
      {isDeleteModalOpen && (
        <DeleteConfirmModal
          title="Delete Task"
          itemName={task.title}
          isDeleting={isDeleting}
          onClose={handleCloseDeleteModal}
          onConfirm={handleDelete}
        />
      )}
    </Wrapper>
  );
};

export default TaskAction;
