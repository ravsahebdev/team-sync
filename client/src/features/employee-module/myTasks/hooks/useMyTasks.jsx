import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import useDebounce, {
  SEARCH_DEBOUNCE_MS,
} from "../../../../shared/hooks/useDebounce";
import {
  getMyTaskAnalyticsApi,
  getMyTasksApi,
  updateMyTaskStatusApi,
} from "../api/myTasksApi";
import { UNREAD_COUNT_QUERY_KEY } from "../../../notifications/hooks/useUnreadNotificationCount";

const useMyTasks = () => {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [page, setPage] = useState(1);
  const [updatingTaskId, setUpdatingTaskId] = useState(null);

  const debouncedSearch = useDebounce(search, SEARCH_DEBOUNCE_MS);
  const filterKey = `${debouncedSearch}|${status}|${priority}`;
  const [lastFilterKey, setLastFilterKey] = useState(filterKey);

  if (filterKey !== lastFilterKey) {
    setLastFilterKey(filterKey);
    if (page !== 1) setPage(1);
  }

  const effectivePage = filterKey !== lastFilterKey ? 1 : page;

  const {
    data: taskListData,
    isPending,
    isFetching,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: [
      "my-tasks",
      { page: effectivePage, search: debouncedSearch, status, priority },
    ],
    queryFn: () =>
      getMyTasksApi({
        page: effectivePage,
        limit: 10,
        search: debouncedSearch,
        status,
        priority,
      }),
    staleTime: 60 * 1000,
    placeholderData: (prev) => prev,
  });

  const { data: analyticsData, isPending: isAnalyticsPending } = useQuery({
    queryKey: ["my-task-analytics"],
    queryFn: getMyTaskAnalyticsApi,
    staleTime: 60 * 1000,
  });

  const stats = useMemo(() => {
    const byStatus = (analyticsData?.tasksByStatus || []).reduce((acc, item) => {
      acc[item._id] = item.count;
      return acc;
    }, {});

    return {
      total: analyticsData?.totalTasks?.[0]?.count ?? 0,
      todo: byStatus.todo ?? 0,
      inProgress: byStatus["in-progress"] ?? 0,
      completed: analyticsData?.completedTasks?.[0]?.count ?? 0,
    };
  }, [analyticsData]);

  const statusMutation = useMutation({
    mutationKey: ["update-my-task-status"],
    mutationFn: updateMyTaskStatusApi,
    onMutate: ({ taskId }) => {
      setUpdatingTaskId(taskId);
    },
    onSuccess: () => {
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ["my-tasks"] }),
        queryClient.invalidateQueries({ queryKey: ["my-task-analytics"] }),
        queryClient.invalidateQueries({ queryKey: ["tasks"] }),
        queryClient.invalidateQueries({ queryKey: ["dashboardStats"] }),
        queryClient.invalidateQueries({ queryKey: UNREAD_COUNT_QUERY_KEY }),
      ]);
      toast.success("Task status updated.");
    },
    onError: (err) => {
      toast.error(
        err?.response?.data?.message || "Failed to update task status.",
      );
    },
    onSettled: () => {
      setUpdatingTaskId(null);
    },
  });

  const handleStatusChange = (taskId, nextStatus) => {
    if (statusMutation.isPending) return;
    statusMutation.mutate({ taskId, status: nextStatus });
  };

  const resetFilters = () => {
    setSearch("");
    setStatus("");
    setPriority("");
    setPage(1);
  };

  const tasks = taskListData?.tasks ?? [];
  const pagination = taskListData?.pagination ?? {
    total: 0,
    page: effectivePage,
    limit: 10,
    totalPages: 1,
  };

  return {
    tasks,
    pagination,
    stats,
    search,
    setSearch,
    status,
    setStatus,
    priority,
    setPriority,
    page: effectivePage,
    setPage,
    hasActiveFilters: Boolean(search || status || priority),
    resetFilters,
    isLoading: isPending && !taskListData,
    isAnalyticsLoading: isAnalyticsPending && !analyticsData,
    isFetching,
    isError: isError && !taskListData,
    error,
    refetch,
    updatingTaskId,
    handleStatusChange,
  };
};

export default useMyTasks;
