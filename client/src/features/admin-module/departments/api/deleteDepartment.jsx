import { axiosInstance } from "../../../../config/axiosInstance";

export const deleteDepartment = async (departmentId) => {
  const response = await axiosInstance.delete(
    `/departments/delete/${departmentId}`,
  );
  return response.data;
};
