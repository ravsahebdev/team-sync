import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { loginEmployee } from "../state/authAction";
import { toast } from "react-toastify";

export const useAuth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isSubmitting = useSelector((store) => store.auth.isLoggingIn);
  const [authError, setAuthError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onTouched",
  });

  const clearAuthError = () => {
    if (authError) setAuthError("");
  };

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const onLoginSubmit = async (data) => {
    if (isSubmitting) return;
    setAuthError("");

    try {
      await dispatch(
        loginEmployee({
          email: data.email.trim(),
          password: data.password,
        }),
      ).unwrap();

      toast.success("Welcome back! Signed in successfully.");
      navigate("/home", { replace: true });
    } catch (errorMessage) {
      setAuthError(
        typeof errorMessage === "string" && errorMessage.trim()
          ? errorMessage
          : "Invalid email or password. Please try again.",
      );
    }
  };

  return {
    register,
    handleSubmit,
    errors,
    isSubmitting,
    authError,
    clearAuthError,
    showPassword,
    togglePasswordVisibility,
    onLoginSubmit,
  };
};
