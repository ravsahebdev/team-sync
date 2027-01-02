import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import {
  getNotificationPreferencesApi,
  updateNotificationPreferencesApi,
} from "../api/settingsApi";

const PREFERENCES_QUERY_KEY = ["notification-preferences"];

const DEFAULT_PREFERENCES = {
  taskAssignments: true,
  taskUpdates: true,
  departmentUpdates: true,
  teamActivity: true,
  emailNotifications: false,
};

const useNotificationPreferences = () => {
  const queryClient = useQueryClient();
  const [pendingKey, setPendingKey] = useState(null);

  const { data, isPending, isError, refetch } = useQuery({
    queryKey: PREFERENCES_QUERY_KEY,
    queryFn: getNotificationPreferencesApi,
    staleTime: 10 * 60 * 1000,
  });

  const preferences = data ?? DEFAULT_PREFERENCES;

  const { mutate, isPending: isSaving } = useMutation({
    mutationKey: ["update-notification-preferences"],
    mutationFn: updateNotificationPreferencesApi,

    onMutate: async (updates) => {
      const [key] = Object.keys(updates);
      setPendingKey(key ?? null);

      await queryClient.cancelQueries({ queryKey: PREFERENCES_QUERY_KEY });
      const previous = queryClient.getQueryData(PREFERENCES_QUERY_KEY);

      queryClient.setQueryData(PREFERENCES_QUERY_KEY, (old) => ({
        ...(old ?? DEFAULT_PREFERENCES),
        ...updates,
      }));

      return { previous };
    },

    onSuccess: (updatedPreferences) => {
      queryClient.setQueryData(PREFERENCES_QUERY_KEY, updatedPreferences);
    },

    onError: (error, _variables, context) => {
      if (context?.previous !== undefined) {
        queryClient.setQueryData(PREFERENCES_QUERY_KEY, context.previous);
      }
      toast.error(
        error?.response?.data?.message ||
          "Failed to update notification preferences.",
      );
    },

    onSettled: () => {
      setPendingKey(null);
    },
  });

  const togglePreference = (key) => {
    if (isPending || isSaving) return;
    mutate({ [key]: !preferences[key] });
  };

  return {
    preferences,
    isLoading: isPending,
    isError,
    isSaving,
    pendingKey,
    togglePreference,
    refetch,
  };
};

export default useNotificationPreferences;
