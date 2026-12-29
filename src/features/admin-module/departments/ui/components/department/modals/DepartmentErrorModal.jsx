import { AlertCircle, X, RotateCcw } from "lucide-react";
import { useEffect, useRef } from "react";

const DepartmentErrorModal = ({
  onClose,
  onRetry,
  isPending = false,
  isEditMode,
  error = null,
  canRetry,
}) => {
  const modalRef = useRef(null);
  const previousFocusRef = useRef(null);
  const isRetryable =
    typeof canRetry === "boolean"
      ? canRetry
      : error
        ? Boolean(error.canRetry)
        : true;

  useEffect(() => {
    previousFocusRef.current = document.activeElement;
    modalRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape" && !isPending) {
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements = modalRef.current?.querySelectorAll(
        'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );

      if (!focusableElements?.length) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [onClose, isPending]);

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center p-4 backdrop-blur-md"
      style={{ backgroundColor: "var(--modal-overlay)" }}
      onClick={!isPending ? onClose : undefined}
    >
      <div
        ref={modalRef}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="department-error-title"
        aria-describedby="department-error-description"
        tabIndex={-1}
        className="w-full max-w-md overflow-hidden rounded-2xl border shadow-2xl outline-none"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-color)",
          boxShadow: "0 0 20px var(--modal-accent-soft)",
        }}
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between border-b px-5 py-4"
          style={{ borderColor: "var(--border-color)" }}
        >
          <div className="flex items-center gap-3">
            <div
              className="rounded-xl p-2.5"
              style={{ backgroundColor: "var(--modal-accent-soft)" }}
            >
              <AlertCircle size={22} style={{ color: "var(--modal-accent)" }} />
            </div>

            <div>
              <h2
                id="department-error-title"
                className="text-lg font-semibold"
                style={{ color: "var(--text-primary)" }}
              >
                {isEditMode
                  ? "Department Update Failed"
                  : "Department Creation Failed"}
              </h2>

              <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                Something went wrong
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isPending}
            aria-label="Close modal"
            className="rounded-lg p-2 transition-colors hover:bg-(--bg-hover) disabled:cursor-not-allowed disabled:opacity-50"
            style={{ color: "var(--text-secondary)" }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="flex flex-col items-center px-6 py-8 text-center">
          <div
            className="mb-4 flex size-16 items-center justify-center rounded-full"
            style={{ backgroundColor: "var(--modal-accent-soft)" }}
          >
            <AlertCircle size={34} style={{ color: "var(--modal-accent)" }} />
          </div>

          <h3
            className="mb-2 text-base font-semibold"
            style={{ color: "var(--text-primary)" }}
          >
            {isEditMode
              ? "We couldn't update your department"
              : "We couldn't create your department"}
          </h3>

          <p
            id="department-error-description"
            className="max-w-sm text-sm leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            {isEditMode
              ? "A technical issue prevented your department from being updated. Your entered information is safe. Please try again."
              : "A technical issue prevented your department from being created. Your entered information is safe. Please try again."}
          </p>
        </div>

        {/* Footer */}
        <div
          className="flex flex-col-reverse gap-3 border-t px-5 py-4 sm:flex-row sm:justify-end"
          style={{ borderColor: "var(--border-color)" }}
        >
          <button
            type="button"
            onClick={onClose}
            disabled={isPending}
            className="rounded-lg border border-(--border-color) px-5 py-2.5 text-sm font-semibold text-(--text-secondary) transition hover:bg-(--bg-hover) disabled:cursor-not-allowed disabled:opacity-50"
          >
            Close
          </button>

          <button
            type="button"
            onClick={() => {
              if (!isPending && isRetryable) {
                onRetry?.();
              }
            }}
            disabled={isPending || !isRetryable}
            className="flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold bg-(--primary-button-bg) text-(--primary-button-text) transition-all hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RotateCcw size={16} className={isPending ? "animate-spin" : ""} />
            {isPending ? "Retrying..." : "Try Again"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DepartmentErrorModal;
