import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createDepartmentApi } from "../api/departmentApi";

export const useCreateDepartment = () => {
  const queryClient = useQueryClient();

  const { mutate, mutateAsync, isPending, error, isSuccess, reset } =
    useMutation({
      mutationFn: createDepartmentApi,

      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["departments"],
        });
      },
    });

  return {
    createDepartment: mutate,
    createDepartmentAsync: mutateAsync,
    isPending,
    error,
    isSuccess,
    reset,
  };
};
