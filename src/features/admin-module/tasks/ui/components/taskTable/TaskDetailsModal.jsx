import {
  X,
  ClipboardList,
  UserRound,
  Flag,
  CalendarDays,
  Clock,
  CheckCircle2,
  AlignLeft,
} from "lucide-react";

import { useEffect, useRef } from "react";
import DetailItem from "./DetailItem";

const TaskDetailsModal = ({ task, onClose }) => {
  const {
    description,
    assignedTo,
    priority,
    status,
    dueDate,
    createdAt,
    updatedAt,
  } = task;

  const modalRef = useRef(null);
  const previousFocusRef = useRef(null);

  const statusLabels = {
    todo: "To Do",
    "in-progress": "In Progress",
    completed: "Completed",
  };

  const formatDate = (date) => {
    return date
      ? new Date(date).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      : "N/A";
  };

  useEffect(() => {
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
  }, [onClose]);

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
        aria-labelledby="task-modal-title"
        tabIndex={-1}
        className="w-full max-w-xl overflow-hidden rounded-2xl border shadow-2xl outline-none"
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
              <ClipboardList
                size={22}
                style={{ color: "var(--modal-accent)" }}
              />
            </div>

            <div>
              <h2
                id="task-modal-title"
                className="text-lg font-semibold text-left" 
                style={{ color: "var(--text-primary)" }}
              >
                Task Details
              </h2>

              <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                Complete task information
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

        {/* Modal Body */}
        <div className="max-h-[75vh] overflow-y-auto p-5">
          {/* Description */}
          <div
            className="mb-4 rounded-xl border p-3"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-color)",
            }}
          >
            <div className="mb-2 flex items-center gap-2">
              <AlignLeft size={17} style={{ color: "var(--modal-accent)" }} />

              <span
                className="text-xs"
                style={{ color: "var(--text-secondary)" }}
              >
                Description
              </span>
            </div>

            <p
              className="wrap-break-word text-sm leading-relaxed text-left"
              style={{ color: "var(--text-primary)" }}
            >
              {description || "No description available."}
            </p>
          </div>

          {/* Task Information Cards */}
          <div className="grid grid-cols-2 gap-3">
            <DetailItem
              icon={UserRound}
              label="Assigned To"
              value={assignedTo?.name}
            />

            <DetailItem icon={Flag} label="Priority" value={priority} />

            <DetailItem
              icon={CheckCircle2}
              label="Status"
              value={statusLabels[status] || status}
            />

            <DetailItem
              icon={CalendarDays}
              label="Due Date"
              value={formatDate(dueDate)}
            />

            <DetailItem
              icon={Clock}
              label="Created Date"
              value={formatDate(createdAt)}
            />

            <DetailItem
              icon={Clock}
              label="Last Updated"
              value={formatDate(updatedAt)}
            />
          </div>
        </div>

        {/* Footer */}
        <div
          className="flex justify-end border-t px-5 py-3.5"
          style={{ borderColor: "var(--border-color)" }}
        >
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-6 py-2 text-sm font-semibold bg-(--primary-button-bg) text-white transition-all hover:brightness-110 active:scale-95"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskDetailsModal;
