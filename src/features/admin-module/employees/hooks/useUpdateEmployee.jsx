import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import { updateEmployee } from "../api/updateEmployee";

const useUpdateEmployee = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["updateEmployee"],
    mutationFn: updateEmployee,

    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
      queryClient.invalidateQueries({ queryKey: ["all-employees"] });
      queryClient.invalidateQueries({
        queryKey: ["employee", variables.empId],
      });
      queryClient.invalidateQueries({ queryKey: ["total-employees"] });
      queryClient.invalidateQueries({ queryKey: ["active-employees"] });
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      queryClient.invalidateQueries({ queryKey: ["kanban-data"] });
      queryClient.invalidateQueries({ queryKey: ["dashboardData"] });

      toast.success("Employee updated successfully!");
    },
  });
};

export default useUpdateEmployee;
