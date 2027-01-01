import { useState } from "react";
import { useSelector } from "react-redux";
import { Eye, Pencil, Trash2 } from "lucide-react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";

import EmployeeDetailsModal from "./EmployeeDetailsModal";
import { getEmployeeErrorInfo } from "../../../utils/employeeError";
import { EMPLOYEE_ROUTES } from "../../../constants/employeeRoutes";
import ActionDropdown from "../../../../../../shared/ui/components/dropdown/ActionDropdown";
import DeleteConfirmModal from "../../../../../../shared/ui/components/modals/DeleteConfirmModal";

const EmployeeAction = ({ employee, deleteEmployee, isDeleting }) => {
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const navigate = useNavigate();
  const currentUserId = useSelector(
    (state) => state.auth.employee?._id ?? state.auth.employee?.id,
  );
  const isSelf =
    Boolean(currentUserId) && String(currentUserId) === String(employee._id);

  const handleDelete = () => {
    if (isSelf) return;

    deleteEmployee(employee._id, {
      onSuccess: () => {
        setIsDeleteModalOpen(false);
        toast.success("Employee deleted successfully!");
      },
      onError: (error) => {
        toast.error(
          getEmployeeErrorInfo(error, "Failed to delete employee!").message,
        );
      },
    });
  };

  return (
    <td className="border-b border-(--row-border)">
      <ActionDropdown
        title="Employee actions"
        actions={[
          {
            label: "View Employee",
            icon: Eye,
            onClick: () => setIsViewModalOpen(true),
          },
          {
            label: "Edit Employee",
            icon: Pencil,
            onClick: () => navigate(EMPLOYEE_ROUTES.edit(employee._id)),
          },
          {
            label: "Delete Employee",
            icon: Trash2,
            onClick: () => setIsDeleteModalOpen(true),
            disabled: isSelf,
            danger: true,
            divider: true,
          },
        ]}
      />

      {/* View Employee Modal */}
      {isViewModalOpen && (
        <EmployeeDetailsModal
          employee={employee}
          onClose={() => setIsViewModalOpen(false)}
        />
      )}

      {/* Delete Employee Confirmation */}
      {isDeleteModalOpen && (
        <DeleteConfirmModal
          title="Delete Employee"
          itemName={employee.name}
          isDeleting={isDeleting}
          onClose={() => setIsDeleteModalOpen(false)}
          onConfirm={handleDelete}
        />
      )}
    </td>
  );
};

export default EmployeeAction;
