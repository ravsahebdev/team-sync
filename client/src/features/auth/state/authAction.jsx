import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosInstance } from "../../../config/axiosInstance";
import { setAuthTokens } from "../../../config/authTokens";

export let loginEmployee = createAsyncThunk(
  "auth/login",
  async (credentials, thunkApi) => {
    try {
      let res = await axiosInstance.post("/auth/login", credentials);
      setAuthTokens(res.data?.tokens);
      return res.data.data;
    } catch (error) {
      return thunkApi.rejectWithValue(
        error.response?.data?.message ||
          error.message ||
          "Unable to sign in. Please try again.",
      );
    }
  },
);

export let demoLoginEmployee = createAsyncThunk(
  "auth/demoLogin",
  async (role, thunkApi) => {
    try {
      let res = await axiosInstance.post("/auth/demo-login", { role });
      setAuthTokens(res.data?.tokens);
      return res.data.data;
    } catch (error) {
      return thunkApi.rejectWithValue(
        error.response?.data?.message ||
          error.message ||
          "Unable to start demo session. Please try again.",
      );
    }
  },
);

export let currentLoggedEmployee = createAsyncThunk(
  "auth/me",
  async (_, thunkApi) => {
    const fetchMe = async () => {
      let res = await axiosInstance.get("/auth/me");
      return res.data.user;
    };

    try {
      return await fetchMe();
    } catch (error) {
      const status = error?.response?.status;
      const isTransient = !status || status >= 500;
      if (isTransient) {
        await new Promise((resolve) => setTimeout(resolve, 1500));
        try {
          return await fetchMe();
        } catch (retryError) {
          return thunkApi.rejectWithValue(
            retryError.response?.data?.message || retryError.message,
          );
        }
      }
      return thunkApi.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
);
