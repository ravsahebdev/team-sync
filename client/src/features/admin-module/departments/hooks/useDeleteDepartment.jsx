import { useMemo } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import { deleteDepartment } from "../api/deleteDepartment";
import { normalizeDepartmentError } from "../utils/departmentError";
import { invalidateDepartmentQueries } from "../utils/invalidateDepartmentQueries";

const DELETE_DEPARTMENT_FALLBACK_ERROR =
  "Failed to delete department. Please try again.";

const useDeleteDepartment = () => {
  const queryClient = useQueryClient();

  const {
    mutate: deleteDepartmentMutation,
    isPending,
    error,
    reset,
  } = useMutation({
    mutationKey: ["delete-department"],
    mutationFn: deleteDepartment,

    onSuccess: () => {
      invalidateDepartmentQueries(queryClient);
      toast.success("Department deleted successfully");
    },

    onError: (mutationError) => {
      const normalizedError = normalizeDepartmentError(
        mutationError,
        DELETE_DEPARTMENT_FALLBACK_ERROR,
      );
      toast.error(normalizedError?.message || DELETE_DEPARTMENT_FALLBACK_ERROR);
    },
  });

  const errorInfo = useMemo(
    () => normalizeDepartmentError(error, DELETE_DEPARTMENT_FALLBACK_ERROR),
    [error],
  );

  return {
    deleteDepartment: deleteDepartmentMutation,
    isPending,
    error,
    errorInfo,
    reset,
  };
};

export default useDeleteDepartment;
