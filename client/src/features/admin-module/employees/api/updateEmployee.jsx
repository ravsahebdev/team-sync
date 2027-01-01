import { axiosInstance } from "../../../../config/axiosInstance";

export const updateEmployee = async ({ empId, data }) => {
  const res = await axiosInstance.patch(`/employee/update/${empId}`, data);
  return res.data.data;
};
