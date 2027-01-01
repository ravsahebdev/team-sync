import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

import { getEmployeeErrorInfo } from "../utils/employeeError";
import { EMPLOYEE_ROUTES } from "../constants/employeeRoutes";

const useEmployeeActions = ({ employee, deleteEmployee }) => {
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const navigate = useNavigate();
  const currentUserId = useSelector(
    (state) => state.auth.employee?._id ?? state.auth.employee?.id,
  );
  const isSelf =
    Boolean(currentUserId) && String(currentUserId) === String(employee._id);

  const handleOpenViewModal = () => setIsViewModalOpen(true);
  const handleCloseViewModal = () => setIsViewModalOpen(false);

  const handleOpenDeleteModal = () => setIsDeleteModalOpen(true);
  const handleCloseDeleteModal = () => setIsDeleteModalOpen(false);

  const handleEdit = () => navigate(EMPLOYEE_ROUTES.edit(employee._id));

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

  return {
    isSelf,
    isViewModalOpen,
    isDeleteModalOpen,
    handleOpenViewModal,
    handleCloseViewModal,
    handleOpenDeleteModal,
    handleCloseDeleteModal,
    handleEdit,
    handleDelete,
  };
};

export default useEmployeeActions;
