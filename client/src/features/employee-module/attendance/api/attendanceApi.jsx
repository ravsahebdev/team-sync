import { axiosInstance } from "../../../../config/axiosInstance";

export const getMyAttendanceApi = async ({ month, page = 1, limit = 31 } = {}) => {
  const response = await axiosInstance.get("/attendance/me", {
    params: { month, page, limit },
  });
  return response.data.data;
};

export const checkInApi = async (note = "") => {
  const response = await axiosInstance.post("/attendance/check-in", { note });
  return response.data.data;
};

export const checkOutApi = async (note = "") => {
  const response = await axiosInstance.post("/attendance/check-out", { note });
  return response.data.data;
};

export const getTeamAttendanceApi = async ({ date, search = "" } = {}) => {
  const response = await axiosInstance.get("/attendance/team", {
    params: { date, search },
  });
  return response.data.data;
};
