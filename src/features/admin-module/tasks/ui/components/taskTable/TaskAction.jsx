import { useState } from "react";
import { Eye, UserPlus, Trash2 } from "lucide-react";
import { toast } from "react-toastify";

import TaskDetailsModal from "./TaskDetailsModal";
import ReassignTaskModal from "./ReassignTaskModal";

import ActionDropdown from "../../../../../../shared/ui/components/dropdown/ActionDropdown";
import DeleteConfirmModal from "../../../../../../shared/ui/components/modals/DeleteConfirmModal";

import useDeleteTask from "../../../hooks/useDeleteTask";
import useAssignTask from "../../../hooks/useAssignTask";

const TaskAction = ({ task }) => {
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isReassignModalOpen, setIsReassignModalOpen] = useState(false);

  const { mutate: assignTask, isPending: isAssigning } = useAssignTask();
  const { mutate: deleteTask, isPending: isDeleting } = useDeleteTask();

  const handleDelete = () => {
    deleteTask(task._id, {
      onSuccess: () => {
        setIsDeleteModalOpen(false);
        toast.success("Task deleted successfully!");
      },
      onError: () => {
        toast.error("Failed to delete task!");
      },
    });
  };

  const handleAssign = (employeeId) => {
    assignTask(
      {
        taskId: task._id,
        employeeId,
      },
      {
        onSuccess: () => {
          setIsReassignModalOpen(false);
          toast.success("Task reassigned successfully!");
        },
        onError: () => {
          toast.error("Failed to reassign task!");
        },
      },
    );
  };

  return (
    <td className="border-b border-(--table-border) text-center">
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
          onClose={() => setIsViewModalOpen(false)}
        />
      )}

      {/* Reassign Task Modal */}
      {isReassignModalOpen && (
        <ReassignTaskModal
          task={task}
          isAssigning={isAssigning}
          onClose={() => setIsReassignModalOpen(false)}
          onAssign={handleAssign}
        />
      )}

      {/* Delete Task Confirmation */}
      {isDeleteModalOpen && (
        <DeleteConfirmModal
          title="Delete Task"
          itemName={task.title}
          isDeleting={isDeleting}
          onClose={() => setIsDeleteModalOpen(false)}
          onConfirm={handleDelete}
        />
      )}
    </td>
  );
};

export default TaskAction;
