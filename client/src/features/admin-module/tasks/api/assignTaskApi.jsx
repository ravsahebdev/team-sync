import { axiosInstance } from "../../../../config/axiosInstance";

const assignTaskApi = async (taskId, employeeId) => {
  try {
    const res = await axiosInstance.patch(`/tasks/assign/${taskId}`, {
      assignedTo: employeeId,
    });

    return res.data;
  } catch (error) {
    console.log("error in assignTaskApi", error);
    throw error;
  }
};

export default assignTaskApi;
