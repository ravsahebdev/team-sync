import { X, Building2 } from "lucide-react";
import { useEffect, useRef } from "react";

import DepartmentInfoSection from "./DepartmentInfoSection";
import DepartmentTeamSection from "./DepartmentTeamSection";

const DepartmentDetailsModal = ({ department, onClose }) => {
  const modalRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!department) return;

    previousFocusRef.current = document.activeElement;

    modalRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements = modalRef.current?.querySelectorAll(
        'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );

      if (!focusableElements?.length) {
        event.preventDefault();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (
        event.shiftKey &&
        (document.activeElement === firstElement ||
          document.activeElement === modalRef.current)
      ) {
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
  }, [department, onClose]);

  if (!department) return null;

  const { name } = department;

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center p-4 backdrop-blur-md"
      style={{ backgroundColor: "var(--modal-overlay)" }}
      onClick={onClose}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="department-modal-title"
        tabIndex={-1}
        className="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border outline-none"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-color)",
          boxShadow: "0 0 20px var(--modal-accent-soft)",
        }}
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between gap-4 border-b px-5 py-4 sm:px-6"
          style={{ borderColor: "var(--border-color)" }}
        >
          <div className="flex min-w-0 items-center gap-3">
            <div
              className="rounded-xl p-2.5"
              style={{ backgroundColor: "var(--modal-accent-soft)" }}
            >
              <Building2 size={22} style={{ color: "var(--modal-accent)" }} />
            </div>

            <div className="min-w-0">
              <h2
                id="department-modal-title"
                className="truncate text-lg font-semibold"
                style={{ color: "var(--text-primary)" }}
              >
                {name}
              </h2>

              <p
                className="mt-0.5 text-xs"
                style={{ color: "var(--text-secondary)" }}
              >
                Department Overview & Team Directory
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-2 transition-colors hover:bg-(--bg-hover)"
            style={{ color: "var(--text-secondary)" }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="flex flex-col gap-5 overflow-y-auto p-5 sm:p-6">
          <DepartmentInfoSection department={department} />

          <DepartmentTeamSection department={department} />
        </div>

        {/* Footer */}
        <div
          className="flex items-center justify-end border-t px-5 py-3.5 sm:px-6"
          style={{
            borderColor: "var(--border-color)",
            backgroundColor: "var(--bg-surface)",
          }}
        >
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border px-4 py-2 text-sm font-semibold transition-colors hover:bg-(--bg-hover)"
            style={{
              borderColor: "var(--border-color)",
              color: "var(--text-secondary)",
            }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default DepartmentDetailsModal;
