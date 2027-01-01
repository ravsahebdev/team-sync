import { useMutation, useQueryClient } from "@tanstack/react-query";
import assignTaskApi from "../api/assignTaskApi";
import { toast } from "react-toastify";
import { invalidateTaskQueries } from "../utils/invalidateTaskQueries";

const useAssignTask = () => {
  const queryClient = useQueryClient();

  const { mutate, isPending, error, reset } = useMutation({
    mutationKey: ["assign-task"],

    mutationFn: ({ taskId, employeeId }) => assignTaskApi(taskId, employeeId),

    onSuccess: () => {
      invalidateTaskQueries(queryClient);

      toast.success("Task assigned successfully!");
    },

    onError: (error) => {
      toast.error(error?.response?.data?.message || "Failed to assign task.");
    },
  });

  return {
    mutate,
    isPending,
    error,
    reset,
  };
};

export default useAssignTask;
