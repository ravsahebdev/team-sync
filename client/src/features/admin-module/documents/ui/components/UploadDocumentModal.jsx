import { useRef, useState } from "react";
import { useSelector } from "react-redux";
import { Loader2, Upload, X } from "lucide-react";
import { toast } from "react-toastify";

import useModalFocus from "../../../../../shared/hooks/useModalFocus";

const UploadDocumentModal = ({ isUploading, onClose, onUpload }) => {
  const isAdmin = useSelector((store) => store.auth.employee?.role === "admin");
  const dialogRef = useRef(null);
  const titleInputRef = useRef(null);

  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [visibility, setVisibility] = useState("team");
  const [description, setDescription] = useState("");

  useModalFocus({
    containerRef: dialogRef,
    initialFocusRef: titleInputRef,
    onClose,
    disableEscape: isUploading,
  });

  const handleFileChange = (event) => {
    const selected = event.target.files?.[0];
    if (!selected) return;

    if (selected.size > 10 * 1024 * 1024) {
      toast.error("File size must be under 10MB.");
      event.target.value = "";
      return;
    }

    setFile(selected);
    if (!title.trim()) {
      setTitle(selected.name.replace(/\.[^.]+$/, ""));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isUploading) return;

    if (!file) {
      toast.error("Please select a file to upload.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    if (title.trim()) formData.append("title", title.trim());
    if (category) formData.append("category", category);
    formData.append("visibility", visibility);
    if (description.trim()) formData.append("description", description.trim());

    onUpload(formData);
  };

  return (
    <div
      className="fixed inset-0 z-110 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={() => {
        if (!isUploading) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="upload-doc-title"
        tabIndex={-1}
        className="w-full max-w-lg rounded-2xl border border-(--border-color) bg-(--bg-surface) p-5 sm:p-6 shadow-2xl outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between gap-3 border-b border-(--border-color) pb-4">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-(--tertiary)/10 text-(--tertiary)">
              <Upload size={19} aria-hidden="true" />
            </div>
            <div>
              <h2
                id="upload-doc-title"
                className="text-base font-semibold text-(--text-primary)"
              >
                Upload Document
              </h2>
              <p className="text-xs text-(--text-muted)">
                PDF, Word, Excel, CSV, Slides, Text, or Images (max 10MB).
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={isUploading}
            onClick={onClose}
            aria-label="Close upload modal"
            className="cursor-pointer rounded-lg p-1.5 text-(--text-muted) transition hover:bg-(--bg-hover) hover:text-(--text-primary)"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="doc-file"
              className="mb-1.5 block text-xs font-medium text-(--text-secondary)"
            >
              File *
            </label>
            <input
              id="doc-file"
              type="file"
              required
              onChange={handleFileChange}
              accept=".pdf,.doc,.docx,.txt,.md,.xls,.xlsx,.csv,.ppt,.pptx,.png,.jpg,.jpeg,.webp,.gif,.svg"
              className="block w-full cursor-pointer rounded-xl border border-(--border-color) bg-(--bg-main) p-2.5 text-xs text-(--text-secondary) file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-(--tertiary)/15 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-(--tertiary)"
            />
          </div>

          <div>
            <label
              htmlFor="doc-title"
              className="mb-1.5 block text-xs font-medium text-(--text-secondary)"
            >
              Title
            </label>
            <input
              ref={titleInputRef}
              id="doc-title"
              type="text"
              maxLength={160}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Q3 Product Roadmap"
              className="min-h-10 w-full rounded-xl border border-(--border-color) bg-(--bg-main) px-3.5 text-sm text-(--text-primary) placeholder:text-(--text-muted)/70 outline-none focus:border-(--tertiary)"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="doc-category"
                className="mb-1.5 block text-xs font-medium text-(--text-secondary)"
              >
                Category
              </label>
              <select
                id="doc-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="min-h-10 w-full cursor-pointer rounded-xl border border-(--border-color) bg-(--bg-main) px-3 text-sm text-(--text-primary) outline-none focus:border-(--tertiary)"
              >
                <option value="">Auto-detect from file</option>
                <option value="documents">Documents</option>
                <option value="spreadsheets">Spreadsheets</option>
                <option value="presentations">Presentations</option>
                <option value="media">Media &amp; Assets</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="doc-visibility"
                className="mb-1.5 block text-xs font-medium text-(--text-secondary)"
              >
                Visibility
              </label>
              <select
                id="doc-visibility"
                value={isAdmin ? visibility : "team"}
                disabled={!isAdmin}
                onChange={(e) => setVisibility(e.target.value)}
                className="min-h-10 w-full cursor-pointer rounded-xl border border-(--border-color) bg-(--bg-main) px-3 text-sm text-(--text-primary) outline-none focus:border-(--tertiary) disabled:cursor-not-allowed disabled:opacity-60"
              >
                <option value="team">Shared with Team</option>
                {isAdmin && <option value="admin">Admin Only</option>}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="doc-description"
              className="mb-1.5 block text-xs font-medium text-(--text-secondary)"
            >
              Description (optional)
            </label>
            <textarea
              id="doc-description"
              rows={2}
              maxLength={500}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief notes about this document..."
              className="w-full rounded-xl border border-(--border-color) bg-(--bg-main) p-3 text-sm text-(--text-primary) placeholder:text-(--text-muted)/70 outline-none focus:border-(--tertiary)"
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              disabled={isUploading}
              onClick={onClose}
              className="cursor-pointer rounded-xl border border-(--border-color) px-4 py-2 text-xs font-medium text-(--text-secondary) transition hover:bg-(--bg-hover)"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isUploading}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-(--primary-button-bg) px-4 py-2 text-xs font-semibold text-(--primary-button-text) transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isUploading && (
                <Loader2 size={14} className="animate-spin" aria-hidden="true" />
              )}
              <span>{isUploading ? "Uploading..." : "Upload"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UploadDocumentModal;
