import { Eye, Pencil, Trash2 } from "lucide-react";

import EmployeeDetailsModal from "./EmployeeDetailsModal";
import useEmployeeActions from "../../../hooks/useEmployeeActions";
import ActionDropdown from "../../../../../../shared/ui/components/dropdown/ActionDropdown";
import DeleteConfirmModal from "../../../../../../shared/ui/components/modals/DeleteConfirmModal";

const EmployeeAction = ({
  employee,
  deleteEmployee,
  isDeleting,
  asCell = true,
}) => {
  const {
    isSelf,
    isViewModalOpen,
    isDeleteModalOpen,
    handleOpenViewModal,
    handleCloseViewModal,
    handleOpenDeleteModal,
    handleCloseDeleteModal,
    handleEdit,
    handleDelete,
  } = useEmployeeActions({ employee, deleteEmployee });

  const Wrapper = asCell ? "td" : "div";
  const wrapperClass = asCell ? "border-b border-(--row-border)" : "shrink-0";

  return (
    <Wrapper className={wrapperClass}>
      <ActionDropdown
        title="Employee actions"
        actions={[
          {
            label: "View Employee",
            icon: Eye,
            onClick: handleOpenViewModal,
          },
          {
            label: "Edit Employee",
            icon: Pencil,
            onClick: handleEdit,
          },
          {
            label: "Delete Employee",
            icon: Trash2,
            onClick: handleOpenDeleteModal,
            disabled: isSelf,
            disabledReason: isSelf
              ? "You can't delete your own account."
              : undefined,
            danger: true,
            divider: true,
          },
        ]}
      />

      {/* View Employee Modal */}
      {isViewModalOpen && (
        <EmployeeDetailsModal
          employee={employee}
          onClose={handleCloseViewModal}
        />
      )}

      {/* Delete Employee Confirmation */}
      {isDeleteModalOpen && (
        <DeleteConfirmModal
          title="Delete Employee"
          itemName={employee.name}
          isDeleting={isDeleting}
          onClose={handleCloseDeleteModal}
          onConfirm={handleDelete}
        />
      )}
    </Wrapper>
  );
};

export default EmployeeAction;
