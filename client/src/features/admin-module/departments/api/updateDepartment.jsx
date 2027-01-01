import { axiosInstance } from "../../../../config/axiosInstance";

export const updateDepartment = async ({ departmentId, departmentData }) => {
  const response = await axiosInstance.patch(
    `/departments/update/${departmentId}`,
    departmentData,
  );

  return response.data;
};
