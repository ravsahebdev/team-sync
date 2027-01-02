import axios from "axios";
import {
  clearAuthTokens,
  getAccessToken,
  getRefreshToken,
  setAccessToken,
} from "./authTokens";

export const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:4000/api",
  withCredentials: true,
});

const setRequestHeader = (config, name, value) => {
  if (!config) return;
  if (!config.headers) {
    config.headers = {};
  }
  if (typeof config.headers.set === "function") {
    config.headers.set(name, value);
  } else {
    config.headers[name] = value;
  }
};

axiosInstance.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    setRequestHeader(config, "Authorization", `Bearer ${token}`);
  }
  return config;
});

let isRefreshing = false;
let failedQueue = [];
let isRedirecting = false;

const processQueue = (error) => {
  failedQueue.forEach((promise) => {
    if (error) {
      promise.reject(error);
    } else {
      promise.resolve();
    }
  });

  failedQueue = [];
};

axiosInstance.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalReq = error.config;

    if (!originalReq) {
      return Promise.reject(error);
    }

    const requestUrl = originalReq.url || "";

    if (
      error.response?.status !== 401 ||
      originalReq._retry ||
      requestUrl.includes("/auth/get-accessToken") ||
      requestUrl.includes("/auth/login") ||
      requestUrl.includes("/auth/demo-login")
    ) {
      return Promise.reject(error);
    }

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      }).then(() => {
        const freshToken = getAccessToken();
        if (freshToken) {
          setRequestHeader(originalReq, "Authorization", `Bearer ${freshToken}`);
        }
        return axiosInstance(originalReq);
      });
    }

    originalReq._retry = true;
    isRefreshing = true;

    try {
      const refreshToken = getRefreshToken();
      const refreshRes = await axiosInstance.get("/auth/get-accessToken", {
        headers: refreshToken ? { "X-Refresh-Token": refreshToken } : undefined,
      });

      const newAccessToken =
        refreshRes.data?.tokens?.accessToken ||
        refreshRes.data?.data?.accessToken;
      if (newAccessToken) {
        setAccessToken(newAccessToken);
        setRequestHeader(originalReq, "Authorization", `Bearer ${newAccessToken}`);
      }

      processQueue(null);

      return axiosInstance(originalReq);
    } catch (refreshError) {
      const status = refreshError?.response?.status;
      const isAuthRejected = status === 401 || status === 403;

      if (isAuthRejected) {
        clearAuthTokens();
      }
      processQueue(refreshError);

      if (isAuthRejected && !isRedirecting && window.location.pathname !== "/") {
        isRedirecting = true;
        window.location.replace("/");
      }

      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  },
);
