import { axiosInstance } from "../../../../config/axiosInstance";

export const EmployeeDataPost = async (credential) => {
  const res = await axiosInstance.post("/employee/create", credential);
  return res;
};
