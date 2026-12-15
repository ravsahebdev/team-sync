import { axiosInstance } from "../../../../config/axiosInstance";

export const getTaskAnalytics = async () => {
  try {
    const response = await axiosInstance.get("/tasks/analytics");
    return response.data.data;
  } catch (error) {
    console.log("error in getTaskAnalytics", error);
    throw error;
  }
};
