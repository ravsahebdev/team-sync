import { useRef } from "react";
import { Loader2, LogOut, X } from "lucide-react";

import useModalFocus from "../../../../shared/hooks/useModalFocus";

const LogoutConfirmModal = ({ isPending = false, onClose, onConfirm }) => {
  const dialogRef = useRef(null);
  const cancelButtonRef = useRef(null);

  useModalFocus({
    containerRef: dialogRef,
    initialFocusRef: cancelButtonRef,
    onClose,
    disableEscape: isPending,
  });

  const handleBackdropClick = () => {
    if (!isPending) onClose();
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
        aria-labelledby="logout-modal-title"
        aria-describedby="logout-modal-description"
        tabIndex={-1}
        className="w-full max-w-md rounded-2xl border border-(--border-color) bg-(--bg-surface) p-6 shadow-2xl outline-none"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-500">
              <LogOut size={19} aria-hidden="true" />
            </div>

            <h2
              id="logout-modal-title"
              className="text-base font-semibold text-(--text-primary) sm:text-lg"
            >
              Sign out of TeamSync?
            </h2>
          </div>

          <button
            type="button"
            disabled={isPending}
            onClick={handleBackdropClick}
            aria-label="Close sign out confirmation"
            className="cursor-pointer rounded-lg p-1.5 text-(--text-muted) transition hover:bg-(--bg-hover) hover:text-(--text-primary) disabled:cursor-not-allowed disabled:opacity-50"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <p
          id="logout-modal-description"
          className="text-sm leading-6 text-(--text-secondary)"
        >
          You will be signed out of your current workspace session on this
          device and will need to sign in again to continue.
        </p>

        <div className="mt-6 flex justify-end gap-2.5">
          <button
            ref={cancelButtonRef}
            type="button"
            disabled={isPending}
            onClick={handleBackdropClick}
            className="cursor-pointer rounded-xl border border-(--border-color) px-4 py-2 text-sm font-medium text-(--text-primary) transition hover:bg-(--bg-hover) disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={isPending}
            onClick={onConfirm}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending ? (
              <Loader2 size={15} className="animate-spin" aria-hidden="true" />
            ) : (
              <LogOut size={15} aria-hidden="true" />
            )}
            <span>{isPending ? "Signing Out..." : "Sign Out"}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default LogoutConfirmModal;
