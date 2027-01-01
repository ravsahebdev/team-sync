import { useEffect, useId, useRef, useState } from "react";
import { CalendarDays, Flag, ChevronDown } from "lucide-react";
import useUpdateTaskStatus from "../../../hooks/useUpdateTaskStatus";
import {
  TASK_STATUS_LABELS,
  TASK_STATUS_OPTIONS,
} from "../../../utils/taskStatus";
import { formatTaskDate } from "../../../utils/formatTaskDate";

const PRIORITY_STYLES = {
  high: "bg-red-500/10 text-red-500",
  medium: "bg-yellow-500/10 text-yellow-500",
  low: "bg-green-500/10 text-green-500",
};

const STATUS_STYLES = {
  todo: "bg-blue-500/10 text-blue-400",
  "in-progress": "bg-yellow-500/10 text-yellow-500",
  completed: "bg-green-500/10 text-green-500",
};

export const TaskAssignee = ({ assignedTo, compact = false }) => {
  const initial = assignedTo?.name?.charAt(0).toUpperCase() || "N";
  const email = assignedTo?.email;

  return (
    <div className="flex items-center gap-2.5 min-w-0">
      <div
        className={`${
          compact ? "w-10 h-10" : "w-11 h-11 lg:w-12 lg:h-12"
        } shrink-0 aspect-square rounded-full bg-yellow-500/10 text-yellow-500 flex items-center justify-center font-semibold`}
      >
        {initial}
      </div>

      <div className="min-w-0">
        <p className="font-semibold text-(--text-primary) truncate">
          {assignedTo?.name || "Unassigned"}
        </p>

        {email && (
          <p className="text-sm text-(--text-secondary) truncate" title={email}>
            {!compact && email.length > 22 ? `${email.slice(0, 22)}...` : email}
          </p>
        )}
      </div>
    </div>
  );
};

export const TaskPriorityBadge = ({ priority, compact = false }) => (
  <span
    className={`inline-flex items-center rounded-full font-medium capitalize ${
      compact
        ? "gap-1.5 px-3 py-1.25 text-xs"
        : "gap-2 px-[clamp(13px,1.7vw,16px)] py-1.75 text-[12.5px] lg:text-[14px]"
    } ${PRIORITY_STYLES[priority] || "bg-gray-500/10 text-gray-500"}`}
  >
    <Flag size={compact ? 13 : 15} />
    {priority}
  </span>
);

export const TaskDueDate = ({ dueDate, status, compact = false }) => {
  const formattedDate = formatTaskDate(dueDate, {
    emptyFallback: "No due date",
    locale: "en-GB",
  });

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const dueDateValue = dueDate ? new Date(dueDate) : null;
  dueDateValue?.setHours(0, 0, 0, 0);

  const isOverdue = dueDate && status !== "completed" && dueDateValue < today;

  return (
    <div
      className={`flex items-center ${compact ? "gap-1.5 text-[clamp(12px,3.5vw,14px)]" : "gap-2  text-[clamp(13px,1.7vw,16px)]"} ${
        isOverdue ? "text-red-500" : "text-(--text-primary)"
      }`}
    >
      <CalendarDays
        size={compact ? 15 : 20}
        className={isOverdue ? "text-red-500" : "text-(--text-secondary)"}
      />
      {formattedDate}
    </div>
  );
};

export const TaskStatusDropdown = ({
  taskId,
  status,
  isOpen,
  onToggle,
  onClose,
  dropdownRef,
  align = "left",
  compact = false,
}) => {
  const [dropdownDirection, setDropdownDirection] = useState("down");
  const menuId = useId();
  const triggerRef = useRef(null);
  const menuRef = useRef(null);
  const openedByKeyboardRef = useRef(false);
  const { mutate: updateStatus, isPending } = useUpdateTaskStatus();

  const updateDirectionAndToggle = (element) => {
    const rect = element.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    setDropdownDirection(spaceBelow < 150 ? "up" : "down");
    onToggle();
  };

  const handleToggle = (event) => {
    openedByKeyboardRef.current = false;
    updateDirectionAndToggle(event.currentTarget);
  };

  const handleTriggerKeyDown = (event) => {
    if (event.key === "Escape" && isOpen) {
      event.preventDefault();
      onClose();
      triggerRef.current?.focus();
      return;
    }

    if (
      !isOpen &&
      (event.key === "ArrowDown" ||
        event.key === "ArrowUp" ||
        event.key === "Enter" ||
        event.key === " ")
    ) {
      event.preventDefault();
      openedByKeyboardRef.current = true;
      updateDirectionAndToggle(event.currentTarget);
    }
  };

  useEffect(() => {
    if (!isOpen || !openedByKeyboardRef.current) return;
    openedByKeyboardRef.current = false;

    const options = menuRef.current?.querySelectorAll(
      '[role="option"]:not([disabled])',
    );
    if (!options?.length) return;

    const activeOption = Array.from(options).find(
      (opt) => opt.getAttribute("aria-selected") === "true",
    );
    (activeOption || options[0]).focus();
  }, [isOpen]);

  const handleMenuKeyDown = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      onClose();
      triggerRef.current?.focus();
      return;
    }

    if (event.key === "Tab") {
      onClose();
      return;
    }

    const options = Array.from(
      menuRef.current?.querySelectorAll('[role="option"]:not([disabled])') || [],
    );
    if (!options.length) return;

    const currentIndex = options.indexOf(document.activeElement);

    if (event.key === "ArrowDown") {
      event.preventDefault();
      const nextIndex = currentIndex < 0 ? 0 : (currentIndex + 1) % options.length;
      options[nextIndex].focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      const prevIndex =
        currentIndex < 0
          ? options.length - 1
          : (currentIndex - 1 + options.length) % options.length;
      options[prevIndex].focus();
    } else if (event.key === "Home") {
      event.preventDefault();
      options[0].focus();
    } else if (event.key === "End") {
      event.preventDefault();
      options[options.length - 1].focus();
    }
  };

  const handleChange = (value) => {
    if (!taskId || isPending) return;

    if (value === status) {
      onClose();
      return;
    }

    updateStatus({ taskId, status: value }, { onSuccess: () => onClose() });
  };

  return (
    <div
      data-status-dropdown
      className="relative inline-block"
      ref={isOpen ? dropdownRef : null}
    >
      <button
        ref={triggerRef}
        type="button"
        onClick={handleToggle}
        onKeyDown={handleTriggerKeyDown}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={isOpen ? menuId : undefined}
        className={`inline-flex items-center justify-between gap-1 rounded-full font-medium transition-colors ${
          compact
            ? "px-3 py-1.25 text-[clamp(12px,3.5vw,14px)]"
            : "px-[clamp(12px,1.7vw,16px)] py-1.75 text-[clamp(13px,1.7vw,16px)]"
        } ${STATUS_STYLES[status] || "bg-gray-500/10 text-gray-500"}`}
      >
        <span>{TASK_STATUS_LABELS[status] || status}</span>
        <ChevronDown
          size={compact ? 15 : 17}
          className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          id={menuId}
          ref={menuRef}
          role="listbox"
          aria-label="Task status"
          onKeyDown={handleMenuKeyDown}
          className={`absolute ${
            align === "right" ? "right-0" : "left-0"
          } z-50 min-w-36 overflow-hidden rounded-md border border-(--table-border) bg-(--bg-surface) shadow-xl ${
            dropdownDirection === "up" ? "bottom-full mb-2" : "top-full mt-2"
          }`}
        >
          {TASK_STATUS_OPTIONS.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              role="option"
              aria-selected={status === value}
              disabled={isPending}
              onClick={() => handleChange(value)}
              className={`block w-full whitespace-nowrap px-4 py-2 text-left text-sm transition-colors ${
                isPending
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-(--bg-hover)"
              } ${
                status === value
                  ? "bg-(--bg-hover) text-(--text-primary)"
                  : "text-(--text-secondary)"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
