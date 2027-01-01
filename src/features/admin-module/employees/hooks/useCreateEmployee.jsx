import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createEmployee } from "../api/createEmployee";

const useCreateEmployee = () => {
  const queryClient = useQueryClient();

  const {
    mutate,
    isPending: postPending,
  } = useMutation({
    mutationKey: ["createEmployee"],
    mutationFn: createEmployee,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["employees"],
      });

      queryClient.invalidateQueries({
        queryKey: ["all-employees"],
      });

      queryClient.invalidateQueries({
        queryKey: ["total-employees"],
      });

      queryClient.invalidateQueries({
        queryKey: ["active-employees"],
      });

      queryClient.invalidateQueries({
        queryKey: ["dashboardData"],
      });
    },
  });

  return {
    mutate,
    postPending,
  };
};

export default useCreateEmployee;
