import { axiosInstance } from "../../../../config/axiosInstance";

const updateTaskStatusApi = async (taskId, status) => {
  try {
    const res = await axiosInstance.patch(`/tasks/status/${taskId}`, {
      status,
    });
    return res.data;

  } catch (error) {
    console.log("error in updateTaskStatusApi", error);
    throw error;
  }
};

export default updateTaskStatusApi;
