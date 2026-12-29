import { axiosInstance } from "../../../../config/axiosInstance";

export const createDepartmentApi = async (data) => {
  const response = await axiosInstance.post("/departments/create", data);
  return response.data;
};