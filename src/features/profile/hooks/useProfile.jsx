import { useQueryClient, useMutation } from "@tanstack/react-query";
import uploadProfile from "../api/uploadProfile";
import { updateEmployee } from "../../admin-module/employees/api/updateEmployee";
import { toast } from "react-toastify";

const useProfile = () => {
  const queryClient = useQueryClient();

  const {
    data: uploadData,
    mutateAsync,
    isPending,
    error,
  } = useMutation({
    mutationKey: ["avatar"],
    mutationFn: (formData) => uploadProfile(formData),
  });

  const updateMutation = useMutation({
    mutationFn: updateEmployee,
    onSuccess: (response, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["employee", variables.empId],
      });

      toast.success("Profile Updated");
    },
    onError: () => {
      toast.error("Failed to update");
    },
  });

  return {
    uploadData,
    mutateAsync,
    updateMutation,
    isPending,
    error,
  };
};

export default useProfile;
