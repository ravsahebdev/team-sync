import { axiosInstance } from "../../../config/axiosInstance";

export const getNotificationsApi = async ({
  category = "all",
  unreadOnly = false,
  page = 1,
  limit = 20,
} = {}) => {
  const response = await axiosInstance.get("/notifications", {
    params: {
      category,
      unreadOnly,
      page,
      limit,
    },
  });
  return response.data.data;
};

export const getUnreadNotificationCountApi = async () => {
  const response = await axiosInstance.get("/notifications/unread-count");
  return response.data.data;
};

export const markNotificationReadApi = async (notificationId) => {
  const response = await axiosInstance.patch(
    `/notifications/${notificationId}/read`,
  );
  return response.data.data;
};

export const markAllNotificationsReadApi = async (category = "all") => {
  const response = await axiosInstance.patch("/notifications/read-all", {
    category,
  });
  return response.data.data;
};

export const deleteNotificationApi = async (notificationId) => {
  const response = await axiosInstance.delete(
    `/notifications/${notificationId}`,
  );
  return response.data;
};

export const clearReadNotificationsApi = async () => {
  const response = await axiosInstance.delete("/notifications/clear-read");
  return response.data.data;
};
