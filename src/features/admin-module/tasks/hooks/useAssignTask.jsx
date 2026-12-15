import { useMutation, useQueryClient } from "@tanstack/react-query";
import assignTaskApi from "../api/assignTaskApi";

const useAssignTask = () => {
  const queryClient = useQueryClient();

  const { mutate, isPending, error } = useMutation({
    mutationKey: ["assign-task"],

    mutationFn: ({ taskId, employeeId }) => assignTaskApi(taskId, employeeId),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      queryClient.invalidateQueries({ queryKey: ["taskAnalytics"] });
      queryClient.invalidateQueries({ queryKey: ["kanban"] });
    },
  });

  return {
    mutate,
    isPending,
    error,
  };
};

export default useAssignTask;
