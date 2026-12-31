import { axiosInstance } from "../../../../config/axiosInstance";

export const EmployeeDataDelete = async (empId) => {
  const res = await axiosInstance.delete(`/employee/delete/${empId}`);
  return res.data;
};
