import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import createTaskApi from "../api/createTaskApi";
import { invalidateTaskQueries } from "../utils/invalidateTaskQueries";

const useCreateTask = () => {
  const queryClient = useQueryClient();

  const { mutate, isPending, error, reset } = useMutation({
    mutationKey: ["create-task"],

    mutationFn: (taskData) => createTaskApi(taskData),

    onSuccess: () => {
      invalidateTaskQueries(queryClient);

      toast.success("Task created successfully!");
    },

    onError: (error) => {
      toast.error(error?.response?.data?.message || "Failed to create task.");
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
