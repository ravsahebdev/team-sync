import { axiosInstance } from "../../../../config/axiosInstance";

export const getEmployeeById = async (empId) => {
  const res = await axiosInstance.get(`/employee/${empId}`);
  return res.data.data;
};
