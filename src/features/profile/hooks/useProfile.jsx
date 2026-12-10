import { useMutation } from "@tanstack/react-query";
import uploadProfile from "../api/uploadProfile";

const useProfile = () => {

  const {
    data: uploadData,
    mutateAsync,
    isPending,
    error,
  } = useMutation({
    mutationKey: ["avatar"],
    mutationFn: (formData) => uploadProfile(formData),
  });

  return {
    uploadData,
    mutateAsync,
    isPending,
    error,
  };
};

export default useProfile;
