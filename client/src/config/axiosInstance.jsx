import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:4000/api",
  withCredentials: true,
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
      }).then(() => axiosInstance(originalReq));
    }

    originalReq._retry = true;
    isRefreshing = true;

    try {
      await axiosInstance.get("/auth/get-accessToken");

      processQueue(null);

      return axiosInstance(originalReq);
    } catch (refreshError) {
      processQueue(refreshError);

      if (!isRedirecting && window.location.pathname !== "/") {
        isRedirecting = true;
        window.location.replace("/");
      }

      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  },
);
