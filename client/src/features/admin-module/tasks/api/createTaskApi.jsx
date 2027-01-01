import { axiosInstance } from "../../../../config/axiosInstance";

const createTaskApi = async (taskData) => {
  try {
    const res = await axiosInstance.post("/tasks/create", taskData);
    return res.data;
  } catch (error) {
    console.log("error in createTaskApi", error);
    throw error;
  }
};

export default createTaskApi;
