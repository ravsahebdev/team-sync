import { axiosInstance } from "../../../config/axiosInstance";
import { setAuthTokens } from "../../../config/authTokens";

export const changePasswordApi = async ({ currentPassword, newPassword }) => {
  const response = await axiosInstance.patch("/auth/change-password", {
    currentPassword,
    newPassword,
  });
  setAuthTokens(response.data?.tokens);
  return response.data;
};

export const getNotificationPreferencesApi = async () => {
  const response = await axiosInstance.get("/auth/preferences");
  return response.data.data;
};

export const updateNotificationPreferencesApi = async (updates) => {
  const response = await axiosInstance.patch("/auth/preferences", updates);
  return response.data.data;
};
