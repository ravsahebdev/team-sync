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
    try {
      let res = await axiosInstance.get("/auth/me");
      return res.data.user;
    } catch (error) {
      return thunkApi.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
);
