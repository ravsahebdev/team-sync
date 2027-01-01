import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { loginEmployee } from "../state/authAction";
import { toast } from "react-toastify";

export let useAuth = () => {
  let dispatch = useDispatch();
  let navigate = useNavigate();
  const isLoading = useSelector((store) => store.auth.isLoading);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onRegisterSubmit = (data) => {
    console.log(data);
  };

  const onLoginSubmit = (data) => {
    if (isLoading) return;
    toast.success("Welcome back! Login successful.");
    dispatch(loginEmployee(data));
    navigate('/home')
  };

  return {
    register,
    handleSubmit,
    errors,
    isLoading,
    onRegisterSubmit,
    onLoginSubmit,
    navigate,
  };
};
