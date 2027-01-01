import { useId, useRef } from "react";
import { X } from "lucide-react";

import useModalFocus from "../../../../../../shared/hooks/useModalFocus";

const TaskModal = ({
  title,
  subtitle,
  icon,
  onClose,
  children,
  width = "max-w-2xl",
  isPending = false,
}) => {
  const titleId = useId();
  const modalRef = useRef(null);

  useModalFocus({
    containerRef: modalRef,
    onClose,
    disableEscape: isPending,
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onMouseDown={(event) =>
        !isPending && event.target === event.currentTarget && onClose()
      }
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={`flex max-h-[90vh] w-full ${width} flex-col overflow-hidden rounded-2xl border border-(--border-color) bg-(--bg-surface) text-(--text-primary) shadow-(--shadow-md) outline-none`}
      >
        {/* HEADER */}
        <div className="flex items-center gap-4 border-b border-(--border-color) p-5 sm:p-6">
          {icon && (
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-(--tertiary)/15 text-(--tertiary)">
              {icon}
            </div>
          )}

          <div className="min-w-0 flex-1">
            <h2
              id={titleId}
              className="truncate text-lg font-semibold"
            >
              {title}
            </h2>

            {subtitle && (
              <p className="mt-1 text-sm text-(--text-muted)">
                {subtitle}
              </p>
            )}
          </div>

          <button
            type="button"
            disabled={isPending}
            onClick={onClose}
            aria-label="Close"
            className="flex size-10 items-center justify-center rounded-xl text-(--text-muted) transition hover:bg-(--bg-hover) hover:text-(--text-primary) disabled:cursor-not-allowed disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </div>

        {/* BODY */}
        <div className="overflow-y-auto">{children}</div>
      </div>
    </div>
  );
};

export default TaskModal;
