import { useMutation, useQueryClient } from "@tanstack/react-query";
import createTaskApi from "../api/createTaskApi";

const useCreateTask = () => {
  const queryClient = useQueryClient();

  const { mutate, isPending, error, reset } = useMutation({
    mutationKey: ["create-task"],
    mutationFn: (taskData) => createTaskApi(taskData),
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
    reset,
  };
};
export default useCreateTask;
