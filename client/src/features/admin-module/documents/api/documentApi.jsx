import { axiosInstance } from "../../../../config/axiosInstance";

export const getDocumentsApi = async ({ category = "all", search = "" } = {}) => {
  const response = await axiosInstance.get("/documents", {
    params: { category, search },
  });
  return response.data.data;
};

export const uploadDocumentApi = async (formData) => {
  const response = await axiosInstance.post("/documents/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data.data;
};

export const downloadDocumentApi = async (docId) => {
  const response = await axiosInstance.get(`/documents/${docId}/download`, {
    responseType: "blob",
  });
  return response;
};

export const deleteDocumentApi = async (docId) => {
  const response = await axiosInstance.delete(`/documents/${docId}`);
  return response.data;
};
