import { axiosInstance } from "../../../config/axiosInstance";

const getDashboardData = async (signal) => {
  try {
    const res = await axiosInstance.get("/dashboard/stats", { signal });
    return res.data.data;
  } catch (error) {
    console.log("error in getDashboardData", error.message);
    throw error;
  }
};

export default getDashboardData;
