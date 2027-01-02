import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { demoLoginEmployee, loginEmployee } from "../state/authAction";
import { toast } from "react-toastify";

export const useAuth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isSubmitting = useSelector((store) => store.auth.isLoggingIn);
  const [activeLoginMode, setActiveLoginMode] = useState(null);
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
    setActiveLoginMode("credentials");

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
    } finally {
      setActiveLoginMode(null);
    }
  };

  const onDemoLogin = async (role) => {
    if (isSubmitting) return;
    setAuthError("");
    setActiveLoginMode(role);

    try {
      await dispatch(demoLoginEmployee(role)).unwrap();

      toast.success(
        role === "admin"
          ? "Signed in as Demo Admin."
          : "Signed in as Demo Employee.",
      );
      navigate("/home", { replace: true });
    } catch (errorMessage) {
      setAuthError(
        typeof errorMessage === "string" && errorMessage.trim()
          ? errorMessage
          : "Unable to start demo session. Please try again.",
      );
    } finally {
      setActiveLoginMode(null);
    }
  };

  return {
    register,
    handleSubmit,
    errors,
    isSubmitting,
    activeLoginMode,
    authError,
    clearAuthError,
    showPassword,
    togglePasswordVisibility,
    onLoginSubmit,
    onDemoLogin,
  };
};
