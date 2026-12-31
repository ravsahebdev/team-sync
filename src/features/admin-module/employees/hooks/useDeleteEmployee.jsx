import { useMutation, useQueryClient } from "@tanstack/react-query";
import { EmployeeDataDelete } from "../api/EmployeeDataDelete";

const useDeleteEmployee = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["deleteEmployee"],
    mutationFn: EmployeeDataDelete,

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
      queryClient.invalidateQueries({ queryKey: ["all-employees"] });
      queryClient.invalidateQueries({ queryKey: ["total-employees"] });
      queryClient.invalidateQueries({ queryKey: ["active-employees"] });
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      queryClient.invalidateQueries({ queryKey: ["kanban-data"] });
      queryClient.invalidateQueries({ queryKey: ["dashboardData"] });
    },
  });
};

export default useDeleteEmployee;
