import { useQueryClient, useMutation } from "@tanstack/react-query";
import { logoutApi } from "../api/logoutApi";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { removeEmployee } from "../../auth/state/authSlice";

const useLogout = () => {
  const dispatch = useDispatch();
  const queryClient = useQueryClient();

  const handleLogout = () => {
    mutate();
  };

  const { mutate, isPending, error } = useMutation({
    mutationKey: ["logout-user"],
    mutationFn: logoutApi,
    onSuccess: () => {
      dispatch(removeEmployee());
      queryClient.clear();
      toast.success("User logged out");
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || "Logout failed");
    },
  });

  return {
    handleLogout,
    isPending,
    error,
  };
};

export default useLogout;
