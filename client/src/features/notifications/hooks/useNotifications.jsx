import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import {
  clearReadNotificationsApi,
  deleteNotificationApi,
  getNotificationsApi,
  markAllNotificationsReadApi,
  markNotificationReadApi,
} from "../api/notificationApi";
import { UNREAD_COUNT_QUERY_KEY } from "./useUnreadNotificationCount";

const DEFAULT_COUNTS = {
  all: 0,
  unread: 0,
  tasks: 0,
  team: 0,
  departments: 0,
};

const useNotifications = () => {
  const queryClient = useQueryClient();
  const [activeCategory, setActiveCategory] = useState("all");
  const [unreadOnly, setUnreadOnly] = useState(false);

  const { data, isPending, isFetching, isError, error, refetch } = useQuery({
    queryKey: ["notifications", { category: activeCategory, unreadOnly }],
    queryFn: () =>
      getNotificationsApi({
        category: activeCategory,
        unreadOnly,
        page: 1,
        limit: 30,
      }),
    staleTime: 15 * 1000,
    refetchInterval: 30 * 1000,
    placeholderData: (prev) => prev,
  });

  const invalidateAll = () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: ["notifications"] }),
      queryClient.invalidateQueries({ queryKey: UNREAD_COUNT_QUERY_KEY }),
    ]);

  const markReadMutation = useMutation({
    mutationKey: ["mark-notification-read"],
    mutationFn: markNotificationReadApi,
    onSuccess: invalidateAll,
    onError: (err) => {
      toast.error(
        err?.response?.data?.message || "Failed to mark notification as read.",
      );
    },
  });

  const markAllReadMutation = useMutation({
    mutationKey: ["mark-all-notifications-read"],
    mutationFn: () => markAllNotificationsReadApi(activeCategory),
    onSuccess: () => {
      invalidateAll();
      toast.success("Notifications marked as read.");
    },
    onError: (err) => {
      toast.error(
        err?.response?.data?.message ||
          "Failed to mark notifications as read.",
      );
    },
  });

  const deleteMutation = useMutation({
    mutationKey: ["delete-notification"],
    mutationFn: deleteNotificationApi,
    onSuccess: invalidateAll,
    onError: (err) => {
      toast.error(
        err?.response?.data?.message || "Failed to delete notification.",
      );
    },
  });

  const clearReadMutation = useMutation({
    mutationKey: ["clear-read-notifications"],
    mutationFn: clearReadNotificationsApi,
    onSuccess: (res) => {
      invalidateAll();
      if (res?.deletedCount > 0) {
        toast.success(`Cleared ${res.deletedCount} read notification(s).`);
      }
    },
    onError: (err) => {
      toast.error(
        err?.response?.data?.message || "Failed to clear read notifications.",
      );
    },
  });

  const notifications = data?.notifications ?? [];
  const counts = data?.counts ?? DEFAULT_COUNTS;
  const hasReadNotifications = counts.all > counts.unread;

  return {
    notifications,
    counts,
    activeCategory,
    setActiveCategory,
    unreadOnly,
    setUnreadOnly,
    isLoading: isPending && !data,
    isFetching,
    isError: isError && !data,
    error,
    refetch,
    hasReadNotifications,
    markAsRead: markReadMutation.mutate,
    isMarkingRead: markReadMutation.isPending,
    markAllAsRead: markAllReadMutation.mutate,
    isMarkingAllRead: markAllReadMutation.isPending,
    deleteNotification: deleteMutation.mutate,
    isDeleting: deleteMutation.isPending,
    clearRead: clearReadMutation.mutate,
    isClearingRead: clearReadMutation.isPending,
  };
};

export default useNotifications;
