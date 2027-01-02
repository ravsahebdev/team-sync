import { useState } from "react";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";

import { changePasswordApi } from "../api/settingsApi";

const useChangePassword = () => {
  const [serverError, setServerError] = useState("");
  const [visibility, setVisibility] = useState({
    current: false,
    next: false,
    confirm: false,
  });

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onTouched",
  });

  const currentPasswordValue = watch("currentPassword");
  const newPasswordValue = watch("newPassword");

  const { mutate, isPending } = useMutation({
    mutationKey: ["change-password"],
    mutationFn: changePasswordApi,
    onSuccess: () => {
      setServerError("");
      reset();
      toast.success("Password updated successfully.");
    },
    onError: (error) => {
      const message =
        error?.response?.data?.message ||
        "Failed to update password. Please try again.";
      setServerError(message);
    },
  });

  const clearServerError = () => {
    if (serverError) setServerError("");
  };

  const toggleVisibility = (field) => {
    setVisibility((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const onSubmit = (data) => {
    if (isPending) return;
    setServerError("");
    mutate({
      currentPassword: data.currentPassword,
      newPassword: data.newPassword,
    });
  };

  return {
    register,
    handleSubmit,
    errors,
    isPending,
    serverError,
    visibility,
    currentPasswordValue,
    newPasswordValue,
    clearServerError,
    toggleVisibility,
    onSubmit,
  };
};

export default useChangePassword;
