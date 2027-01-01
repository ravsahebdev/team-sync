import { axiosInstance } from "../../../config/axiosInstance";

const uploadProfile = async (formData) => {
  try {
    let res = await axiosInstance.post("/employee/upload-profile", formData);
    return res.data;
  } catch (error) {
    console.log("error in uploadProfile");
    throw error;
  }
};

export default uploadProfile;
