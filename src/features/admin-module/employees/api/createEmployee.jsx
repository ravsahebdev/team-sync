import { axiosInstance } from "../../../../config/axiosInstance";

export const createEmployee = async (credential) => {
  const res = await axiosInstance.post("/employee/create", credential);
  return res.data.data;
};
