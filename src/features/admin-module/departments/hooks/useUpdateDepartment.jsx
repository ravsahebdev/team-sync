import { useMemo } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import { updateDepartment } from "../api/updateDepartment";
import { normalizeDepartmentError } from "../utils/departmentError";
import { invalidateDepartmentQueries } from "../utils/invalidateDepartmentQueries";

const UPDATE_DEPARTMENT_FALLBACK_ERROR =
  "Failed to update department. Please try again.";

const useUpdateDepartment = () => {
  const queryClient = useQueryClient();

  const {
    mutate: updateDepartmentMutation,
    isPending,
    error,
    reset,
  } = useMutation({
    mutationKey: ["update-department"],
    mutationFn: updateDepartment,

    onSuccess: () => {
      invalidateDepartmentQueries(queryClient);
      toast.success("Department updated successfully");
    },

    onError: (mutationError) => {
      const normalizedError = normalizeDepartmentError(
        mutationError,
        UPDATE_DEPARTMENT_FALLBACK_ERROR,
      );
      toast.error(normalizedError?.message || UPDATE_DEPARTMENT_FALLBACK_ERROR);
    },
  });

  const errorInfo = useMemo(
    () => normalizeDepartmentError(error, UPDATE_DEPARTMENT_FALLBACK_ERROR),
    [error],
  );

  return {
    updateDepartment: updateDepartmentMutation,
    isPending,
    error,
    errorInfo,
    reset,
  };
};

export default useUpdateDepartment;
