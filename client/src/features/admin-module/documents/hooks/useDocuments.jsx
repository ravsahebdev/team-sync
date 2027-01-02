import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import useDebounce, {
  SEARCH_DEBOUNCE_MS,
} from "../../../../shared/hooks/useDebounce";
import {
  deleteDocumentApi,
  downloadDocumentApi,
  getDocumentsApi,
  uploadDocumentApi,
} from "../api/documentApi";

const DEFAULT_STATS = {
  totalDocuments: 0,
  sharedFiles: 0,
  teamAccess: 0,
  recentUploads: 0,
  byCategory: {
    documents: 0,
    spreadsheets: 0,
    presentations: 0,
    media: 0,
  },
};

const useDocuments = () => {
  const queryClient = useQueryClient();
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [docToDelete, setDocToDelete] = useState(null);
  const [downloadingId, setDownloadingId] = useState(null);

  const debouncedSearch = useDebounce(search, SEARCH_DEBOUNCE_MS);

  const { data, isPending, isFetching, isError, refetch } = useQuery({
    queryKey: ["documents", { category: activeCategory, search: debouncedSearch }],
    queryFn: () =>
      getDocumentsApi({
        category: activeCategory,
        search: debouncedSearch,
      }),
    staleTime: 60 * 1000,
    placeholderData: (prev) => prev,
  });

  const uploadMutation = useMutation({
    mutationKey: ["upload-document"],
    mutationFn: uploadDocumentApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["documents"] });
      setIsUploadOpen(false);
      toast.success("Document uploaded successfully.");
    },
    onError: (err) => {
      toast.error(
        err?.response?.data?.message || "Failed to upload document.",
      );
    },
  });

  const deleteMutation = useMutation({
    mutationKey: ["delete-document"],
    mutationFn: deleteDocumentApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["documents"] });
      setDocToDelete(null);
      toast.success("Document deleted successfully.");
    },
    onError: (err) => {
      toast.error(
        err?.response?.data?.message || "Failed to delete document.",
      );
    },
  });

  const handleDownload = async (doc) => {
    if (!doc?._id || downloadingId) return;
    try {
      setDownloadingId(doc._id);
      const response = await downloadDocumentApi(doc._id);
      const blob = new Blob([response.data], {
        type: doc.mimeType || "application/octet-stream",
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = doc.originalName || doc.title || "document";
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);

      queryClient.invalidateQueries({ queryKey: ["documents"] });
    } catch (err) {
      toast.error(
        err?.response?.data?.message || "Failed to download document.",
      );
    } finally {
      setDownloadingId(null);
    }
  };

  const handleUpload = (formData) => {
    if (uploadMutation.isPending) return;
    uploadMutation.mutate(formData);
  };

  const handleConfirmDelete = () => {
    if (!docToDelete?._id || deleteMutation.isPending) return;
    deleteMutation.mutate(docToDelete._id);
  };

  return {
    documents: data?.documents ?? [],
    stats: data?.stats ?? DEFAULT_STATS,
    activeCategory,
    setActiveCategory,
    search,
    setSearch,
    isLoading: isPending && !data,
    isFetching,
    isError: isError && !data,
    refetch,
    isUploadOpen,
    setIsUploadOpen,
    handleUpload,
    isUploading: uploadMutation.isPending,
    downloadingId,
    handleDownload,
    docToDelete,
    setDocToDelete,
    handleConfirmDelete,
    isDeleting: deleteMutation.isPending,
  };
};

export default useDocuments;
