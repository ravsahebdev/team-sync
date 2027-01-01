import { axiosInstance } from "../../../../config/axiosInstance";

export const deleteEmployee = async (empId) => {
  const res = await axiosInstance.delete(`/employee/delete/${empId}`);
  return res.data.data;
};
