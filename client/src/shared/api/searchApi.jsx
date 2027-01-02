import { axiosInstance } from "../../config/axiosInstance";

export const globalSearchApi = async (query) => {
  const response = await axiosInstance.get("/search", {
    params: { q: query },
  });
  return response.data.data;
};
