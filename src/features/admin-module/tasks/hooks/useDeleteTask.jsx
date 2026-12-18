import { useMutation, useQueryClient } from "@tanstack/react-query";
import deleteTaskApi from "../api/deleteTaskApi";
import { toast } from "react-toastify";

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
        queryKey: ["kanban-data"],
      });

      queryClient.invalidateQueries({ queryKey: ["dashboardData"] });

      toast.success("Task deleted successfully!");
    },

    onError: (error) => {
      toast.error(error?.response?.data?.message || "Failed to delete task.");
    },
  });

  return {
    mutate,
    isPending,
    error,
  };
};

export default useDeleteTask;
