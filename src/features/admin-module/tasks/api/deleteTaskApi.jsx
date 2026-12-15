import { axiosInstance } from "../../../../config/axiosInstance";

const deleteTaskApi = async (taskId) => {
  try {
    const res = await axiosInstance.delete(`/tasks/delete/${taskId}`);
    return res.data;
  } catch (error) {
    console.log("error in deleteTaskApi", error);
    throw error;
  }
};

export default deleteTaskApi;
