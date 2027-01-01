import { axiosInstance } from "../../../../config/axiosInstance";

export const getTasks = async (params = {}) => {
  try {
    const response = await axiosInstance.get("/tasks", { params });
    return response.data.data;
  } catch (error) {
    console.log("error in taskApi", error);
    throw error;
  }
};

export const getKanbanData = async () => {
  try {
    const response = await axiosInstance.get("/tasks/kanban");
    return response.data.data;
  } catch (error) {
    console.log("error in taskApi kanban", error);
    throw error;
  }
};
