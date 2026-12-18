import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateDepartment } from "../api/updateDepartment";

const useUpdateDepartment = () => {
  const queryClient = useQueryClient();

  const {
    mutate: updateDepartmentMutation,
    isPending,
    error,
  } = useMutation({
    mutationFn: updateDepartment,

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["departments"] });
    },
  });

  return {
    updateDepartment: updateDepartmentMutation,
    isPending,
    error,
  };
};

export default useUpdateDepartment;
