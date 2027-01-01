import { AlertTriangle, LoaderCircle, X } from "lucide-react";
import { useRef } from "react";

import useModalFocus from "../../../hooks/useModalFocus";

const DeleteConfirmModal = ({
  title = "Delete Confirmation",
  itemName,
  isDeleting = false,
  onClose,
  onConfirm,
}) => {
  const dialogRef = useRef(null);
  const cancelButtonRef = useRef(null);

  useModalFocus({
    containerRef: dialogRef,
    initialFocusRef: cancelButtonRef,
    onClose,
    disableEscape: isDeleting,
  });

  const handleBackdropClick = () => {
    if (!isDeleting) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-110 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={handleBackdropClick}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-modal-title"
        aria-describedby="delete-modal-description"
        tabIndex={-1}
        className="w-full max-w-md rounded-2xl border border-(--border-color) bg-(--bg-surface) p-6 shadow-2xl outline-none"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-red-500/10 p-3 text-red-500">
              <AlertTriangle size={22} />
            </div>

            <h2
              id="delete-modal-title"
              className="text-lg font-semibold text-(--text-primary)"
            >
              {title}
            </h2>
          </div>

          <button
            type="button"
            disabled={isDeleting}
            onClick={handleBackdropClick}
            aria-label="Close delete confirmation"
            className="rounded-lg p-2 text-(--text-secondary) transition hover:bg-(--bg-hover) disabled:opacity-50"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        {/* Modal Content */}
        <p
          id="delete-modal-description"
          className="text-sm leading-6 text-(--text-secondary)"
        >
          Are you sure you want to delete{" "}
          <span className="font-semibold text-(--text-primary)">
            {itemName || "this item"}
          </span>
          ? This action cannot be undone.
        </p>

        {/* Modal Actions */}
        <div className="mt-7 flex justify-end gap-3">
          <button
            ref={cancelButtonRef}
            type="button"
            disabled={isDeleting}
            onClick={handleBackdropClick}
            className="rounded-lg border border-(--border-color) px-4 py-2 text-sm font-medium text-(--text-primary) transition hover:bg-(--bg-hover) disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={isDeleting}
            onClick={onConfirm}
            className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isDeleting && <LoaderCircle size={16} className="animate-spin" />}

            {isDeleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmModal;
