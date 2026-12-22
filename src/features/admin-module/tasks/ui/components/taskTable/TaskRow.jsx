import { memo, useState } from "react";
import {
  CalendarDays,
  Flag,
  ChevronDown,
} from "lucide-react";
import useUpdateTaskStatus from "../../../hooks/useUpdateTaskStatus";
import {
  TASK_STATUS_LABELS,
  TASK_STATUS_OPTIONS,
} from "../../../utils/taskStatus";
import { formatTaskDate } from "../../../utils/formatTaskDate";
import TaskAction from "./TaskAction";

const TaskRow = ({
  task,
  isStatusOpen,
  onStatusToggle,
  onStatusClose,
  statusDropdownRef,
}) => {
  const { title, assignedTo, priority, status, dueDate } = task;

  const [dropdownDirection, setDropdownDirection] = useState("down");

  const { mutate: updateStatus, isPending } = useUpdateTaskStatus();

  const priorityStyles = {
    high: "bg-red-500/10 text-red-500",
    medium: "bg-yellow-500/10 text-yellow-500",
    low: "bg-green-500/10 text-green-500",
  };

  const statusStyles = {
    todo: "bg-blue-500/10 text-blue-400",
    "in-progress": "bg-yellow-500/10 text-yellow-500",
    completed: "bg-green-500/10 text-green-500",
  };

  const formattedDate = formatTaskDate(dueDate, {
    emptyFallback: "No due date",
    locale: "en-GB",
  });

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const dueDateValue = dueDate ? new Date(dueDate) : null;
  dueDateValue?.setHours(0, 0, 0, 0);

  const isOverdue = dueDate && status !== "completed" && dueDateValue < today;

  const initial = assignedTo?.name?.charAt(0).toUpperCase() || "N";

  const handleStatusToggle = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;

    setDropdownDirection(spaceBelow < 150 ? "up" : "down");
    onStatusToggle();
  };

  const handleStatusChange = (value) => {
    if (!task?._id) return;

    // Prevent unnecessary API request
    if (value === status) {
      onStatusClose();
      return;
    }

    updateStatus(
      {
        taskId: task._id,
        status: value,
      },
      {
        onSuccess: () => {
          onStatusClose();
        },
      },
    );
  };

  return (
    <tr className="hover:bg-(--row-hover-bg) transition-colors duration-200">
      {/* Task */}
      <td className="py-7 pl-5 border-b border-(--table-border)">
        <p
          className="font-semibold text-(--text-primary) truncate"
          title={title}
        >
          {title?.length > 22 ? `${title.slice(0, 22)}...` : title}
        </p>
      </td>

      {/* Assignee */}
      <td className="border-b border-(--table-border)">
        <div className="flex items-center gap-2.5">
          <div className="w-12 h-12 shrink-0 aspect-square rounded-full bg-yellow-500/10 text-yellow-500 flex items-center justify-center font-semibold">
            {initial}
          </div>

          <div className="min-w-0">
            <p className="font-semibold text-(--text-primary)">
              {assignedTo?.name || "Unassigned"}
            </p>

            <p
              className="text-sm text-(--text-secondary)"
              title={assignedTo?.email}
            >
              {assignedTo?.email?.length > 22
                ? `${assignedTo.email.slice(0, 22)}...`
                : assignedTo?.email}
            </p>
          </div>
        </div>
      </td>

      {/* Priority */}
      <td className="border-b border-(--table-border) text-center">
        <span
          className={`inline-flex items-center gap-2 px-4 py-1.75 text-[14px] rounded-full font-medium capitalize ${
            priorityStyles[priority] || "bg-gray-500/10 text-gray-500"
          }`}
        >
          <Flag size={15} />
          {priority}
        </span>
      </td>

      {/* Status */}
      <td className="border-b border-(--table-border) text-center">
        <div
          className="relative inline-block"
          ref={isStatusOpen ? statusDropdownRef : null}
        >
          <button
            type="button"
            onClick={handleStatusToggle}
            className={`inline-flex items-center justify-between gap-1 px-4 py-1.75 text-[14px] rounded-full font-medium transition-colors ${
              statusStyles[status] || "bg-gray-500/10 text-gray-500"
            }`}
          >
            <span>{TASK_STATUS_LABELS[status] || status}</span>

            <ChevronDown
              size={17}
              className={`transition-transform ${
                isStatusOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {isStatusOpen && (
            <div
              className={`absolute left-0 z-50 min-w-36 overflow-hidden rounded-md border border-(--table-border) bg-(--bg-surface) shadow-xl ${
                dropdownDirection === "up"
                  ? "bottom-full mb-2"
                  : "top-full mt-2"
              }`}
            >
              {TASK_STATUS_OPTIONS.map(({ value, label }) => (
                <button
                  key={value}
                  type="button"
                  disabled={isPending}
                  onClick={() => handleStatusChange(value)}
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
      </td>

      {/* Due Date */}
      <td className="border-b border-(--table-border)">
        <div
          className={`flex items-center gap-2  ${
            isOverdue ? "text-red-500" : "text-(--text-primary)"
          }`}
        >
          <CalendarDays
            size={20}
            className={isOverdue ? "text-red-500" : "text-(--text-secondary)"}
          />
          {formattedDate}
        </div>
      </td>

      {/* Actions */}
      <TaskAction task={task} />
    </tr>
  );
};

export default memo(TaskRow);
