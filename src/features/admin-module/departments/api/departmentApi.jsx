import { axiosInstance } from "../../../../config/axiosInstance";

// Create Department
export const createDepartmentApi = async (data) => {
  try {
    const res = await axiosInstance.post("/departments/create", data);
    return res.data;
  } catch (error) {
    console.error("Error creating department:", error);
    throw error;
  }
};