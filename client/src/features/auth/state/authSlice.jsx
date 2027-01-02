import { createSlice } from "@reduxjs/toolkit";
import {
  currentLoggedEmployee,
  demoLoginEmployee,
  loginEmployee,
} from "./authAction";

let authSlice = createSlice({
  name: "auth",
  initialState: {
    employee: null,
    isLoading: true,
    isLoggingIn: false,
  },
  reducers: {
    addEmployee: (state, action) => {
      state.employee = action.payload;
      state.isLoading = false;
    },
    removeEmployee: (state) => {
      state.employee = null;
      state.isLoading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginEmployee.pending, (state) => {
        state.isLoggingIn = true;
      })
      .addCase(loginEmployee.fulfilled, (state, action) => {
        state.employee = action.payload;
        state.isLoggingIn = false;
        state.isLoading = false;
      })
      .addCase(loginEmployee.rejected, (state) => {
        state.isLoggingIn = false;
      })
      .addCase(demoLoginEmployee.pending, (state) => {
        state.isLoggingIn = true;
      })
      .addCase(demoLoginEmployee.fulfilled, (state, action) => {
        state.employee = action.payload;
        state.isLoggingIn = false;
        state.isLoading = false;
      })
      .addCase(demoLoginEmployee.rejected, (state) => {
        state.isLoggingIn = false;
      })
      .addCase(currentLoggedEmployee.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(currentLoggedEmployee.fulfilled, (state, action) => {
        state.employee = action.payload;
        state.isLoading = false;
      })
      .addCase(currentLoggedEmployee.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export let { addEmployee, removeEmployee } = authSlice.actions;
export default authSlice.reducer;