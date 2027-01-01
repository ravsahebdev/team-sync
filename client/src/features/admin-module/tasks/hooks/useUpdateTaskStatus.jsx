import { useMutation, useQueryClient } from "@tanstack/react-query";
import updateTaskStatusApi from "../api/updateTaskStatusApi";
import { toast } from "react-toastify";
import { invalidateTaskQueries } from "../utils/invalidateTaskQueries";

const useUpdateTaskStatus = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationKey: ["status-update"],
    mutationFn: ({ taskId, status }) => updateTaskStatusApi(taskId, status),
    onSuccess: async () => {
      // Keep the mutation pending until the affected views have refreshed.
      await invalidateTaskQueries(queryClient);
      toast.success("Task status updated successfully!");
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message || "Failed to update task status.",
      );
    },
  });

  return {
    mutate: mutation.mutate,
    mutateAsync: mutation.mutateAsync,
    isPending: mutation.isPending,
    isError: mutation.isError,
    error: mutation.error,
    reset: mutation.reset,
  };
};

export default useUpdateTaskStatus;
