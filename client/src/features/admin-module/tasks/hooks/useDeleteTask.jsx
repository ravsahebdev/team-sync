import { useMutation, useQueryClient } from "@tanstack/react-query";
import deleteTaskApi from "../api/deleteTaskApi";
import { toast } from "react-toastify";
import { invalidateTaskQueries } from "../utils/invalidateTaskQueries";

const useDeleteTask = () => {
  const queryClient = useQueryClient();

  const { mutate, isPending, error, reset } = useMutation({
    mutationKey: ["delete-task"],

    mutationFn: (taskId) => deleteTaskApi(taskId),

    onSuccess: () => {
      invalidateTaskQueries(queryClient);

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
    reset,
  };
};

export default useDeleteTask;
