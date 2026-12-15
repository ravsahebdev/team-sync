import { useMutation, useQueryClient } from "@tanstack/react-query";
import deleteTaskApi from "../api/deleteTaskApi";

const useDeleteTask = () => {
  const queryClient = useQueryClient();

  const { mutate, isPending, error } = useMutation({
    mutationKey: ["delete-task"],

    mutationFn: (taskId) => deleteTaskApi(taskId),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["tasks"],
      });

      queryClient.invalidateQueries({
        queryKey: ["taskAnalytics"],
      });

      queryClient.invalidateQueries({
        queryKey: ["kanban"],
      });
    },
  });

  return {
    mutate,
    isPending,
    error,
  };
};

export default useDeleteTask;
