import { useQuery } from "@tanstack/react-query";
import { getTaskAnalytics } from "../api/getTaskAnalytics";

const useTaskAnalytics = () => {
  const {
    data: taskAnalytics,
    error: taskAnalyticsError,
    isError: isTaskAnalyticsError,
    isPending: taskAnalyticsPending,
    isFetching: isTaskAnalyticsFetching,
    refetch: refetchTaskAnalytics,
  } = useQuery({
    queryKey: ["taskAnalytics"],
    queryFn: getTaskAnalytics,
    staleTime: 10 * 60 * 1000,
  });

  const totalTasks = taskAnalytics?.totalTasks?.[0]?.count ?? 0;

  const completed =
    taskAnalytics?.tasksByStatus?.find((item) => item._id === "completed")
      ?.count ?? 0;

  const inProgress =
    taskAnalytics?.tasksByStatus?.find((item) => item._id === "in-progress")
      ?.count ?? 0;

  const todo =
    taskAnalytics?.tasksByStatus?.find((item) => item._id === "todo")?.count ??
    0;

  const completionPercentage =
    totalTasks > 0 ? Math.round((completed / totalTasks) * 100) : 0;

  const highPriority =
    taskAnalytics?.tasksByPriority?.find((item) => item._id === "high")
      ?.count ?? 0;

  const mediumPriority =
    taskAnalytics?.tasksByPriority?.find((item) => item._id === "medium")
      ?.count ?? 0;

  const lowPriority =
    taskAnalytics?.tasksByPriority?.find((item) => item._id === "low")?.count ??
    0;

  return {
    taskAnalytics,
    taskAnalyticsError,
    isTaskAnalyticsError,
    taskAnalyticsPending,
    isTaskAnalyticsFetching,
    refetchTaskAnalytics,

    totalTasks,
    completed,
    inProgress,
    todo,
    completionPercentage,

    highPriority,
    mediumPriority,
    lowPriority,
  };
};

export default useTaskAnalytics;
