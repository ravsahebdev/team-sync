import { useMutation, useQueryClient } from "@tanstack/react-query";
import assignTaskApi from "../api/assignTaskApi";
import { toast } from "react-toastify";

const useAssignTask = () => {
  const queryClient = useQueryClient();

  const { mutate, isPending, error } = useMutation({
    mutationKey: ["assign-task"],

    mutationFn: ({ taskId, employeeId }) => assignTaskApi(taskId, employeeId),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      queryClient.invalidateQueries({ queryKey: ["taskAnalytics"] });
      queryClient.invalidateQueries({ queryKey: ["kanban-data"] });
      queryClient.invalidateQueries({ queryKey: ["dashboardData"] });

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
  };
};

export default useAssignTask;
