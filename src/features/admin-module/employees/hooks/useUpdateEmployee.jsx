import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import { updateEmployee } from "../api/updateEmployee";

const useUpdateEmployee = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["updateEmployee"],
    mutationFn: updateEmployee,

    onSuccess: (updatedEmployee, variables) => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
      queryClient.invalidateQueries({ queryKey: ["all-employees"] });
      if (updatedEmployee) {
        queryClient.setQueryData(
          ["employee", variables.empId],
          updatedEmployee,
        );
      } else {
        queryClient.invalidateQueries({
          queryKey: ["employee", variables.empId],
          refetchType: "none",
        });
      }
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      queryClient.invalidateQueries({ queryKey: ["kanban-data"] });
      queryClient.invalidateQueries({ queryKey: ["dashboardData"] });

      toast.success("Employee updated successfully!");
    },
  });
};

export default useUpdateEmployee;
