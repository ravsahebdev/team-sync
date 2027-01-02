import { axiosInstance } from "../../../config/axiosInstance";
import { clearAuthTokens, getRefreshToken } from "../../../config/authTokens";

export const logoutApi = async () => {
  try {
    const refreshToken = getRefreshToken();
    let res = await axiosInstance.post(
      "/auth/logout",
      refreshToken ? { refreshToken } : undefined,
      {
        headers: refreshToken ? { "X-Refresh-Token": refreshToken } : undefined,
      },
    );
    return res;
  } catch (error) {
    console.log("error in logout api", error);
    throw error;
  } finally {
    clearAuthTokens();
  }
};
