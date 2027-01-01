import { useMemo } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import { createDepartmentApi } from "../api/departmentApi";
import { normalizeDepartmentError } from "../utils/departmentError";
import { invalidateDepartmentQueries } from "../utils/invalidateDepartmentQueries";

const CREATE_DEPARTMENT_FALLBACK_ERROR =
  "Failed to create department. Please try again.";

const useCreateDepartment = () => {
  const queryClient = useQueryClient();

  const { mutate, isPending, error, reset } = useMutation({
    mutationKey: ["create-department"],
    mutationFn: createDepartmentApi,

    onSuccess: () => {
      invalidateDepartmentQueries(queryClient);
      toast.success("Department created successfully");
    },

    onError: (mutationError) => {
      const normalizedError = normalizeDepartmentError(
        mutationError,
        CREATE_DEPARTMENT_FALLBACK_ERROR,
      );
      toast.error(normalizedError?.message || CREATE_DEPARTMENT_FALLBACK_ERROR);
    },
  });

  const errorInfo = useMemo(
    () => normalizeDepartmentError(error, CREATE_DEPARTMENT_FALLBACK_ERROR),
    [error],
  );

  return {
    createDepartment: mutate,
    isPending,
    error,
    errorInfo,
    reset,
  };
};

export default useCreateDepartment;
