import { useMutation, useQueryClient } from "@tanstack/react-query";
import updateTaskStatusApi from "../api/updateTaskStatusApi";

const useUpdateTaskStatus = () => {
  const queryClient = useQueryClient();

  const { mutate, isPending, error } = useMutation({
    mutationKey: ["status-update"],

    mutationFn: ({ taskId, status }) => updateTaskStatusApi(taskId, status),

    onSuccess: () => {
      // Refresh task list
      queryClient.invalidateQueries({
        queryKey: ["tasks"],
      });

      // Refresh task analytics
      queryClient.invalidateQueries({
        queryKey: ["taskAnalytics"],
      });

      // Refresh Kanban data, if cached
      queryClient.invalidateQueries({
        queryKey: ["kanban-data"],
      });
    },
  });

  return {
    mutate,
    isPending,
    error,
  };
};

export default useUpdateTaskStatus;
