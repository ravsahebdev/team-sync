import { axiosInstance } from "../../../../config/axiosInstance";

export const getMyTasksApi = async ({
  page = 1,
  limit = 10,
  search = "",
  status = "",
  priority = "",
} = {}) => {
  const response = await axiosInstance.get("/tasks", {
    params: { page, limit, search, status, priority },
  });
  return response.data.data;
};

export const getMyTaskAnalyticsApi = async () => {
  const response = await axiosInstance.get("/tasks/analytics");
  return response.data.data;
};

export const updateMyTaskStatusApi = async ({ taskId, status }) => {
  const response = await axiosInstance.patch(`/tasks/status/${taskId}`, {
    status,
  });
  return response.data.data;
};
