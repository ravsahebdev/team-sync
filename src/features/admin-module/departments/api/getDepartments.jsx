import { axiosInstance } from "../../../../config/axiosInstance";

export const normalizeDepartmentsResponse = (responseData) => {
  if (Array.isArray(responseData?.data)) {
    return responseData.data;
  }

  const message =
    typeof responseData?.message === "string" && responseData.message.trim()
      ? responseData.message.trim()
      : "Invalid departments response format.";

  const error = new Error(message);
  error.response = { data: responseData };
  throw error;
};

export const getDepartments = async () => {
  const response = await axiosInstance.get("/departments");
  return normalizeDepartmentsResponse(response.data);
};
