import { axiosInstance } from "../../../config/axiosInstance";

const getDashboardData = async () => {
  try {
    let res = await axiosInstance.get("/dashboard/stats");
    return res.data.data;
  } catch (error) {
    console.log("error in getDashboardData", error);
    throw error;
  }
};

export default getDashboardData;
