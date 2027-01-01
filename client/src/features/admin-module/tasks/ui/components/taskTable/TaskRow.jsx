import { memo } from "react";
import TaskAction from "./TaskAction";
import {
  TaskAssignee,
  TaskPriorityBadge,
  TaskDueDate,
  TaskStatusDropdown,
} from "./TaskParts";

const TaskRow = ({
  task,
  variant = "table",
  isStatusOpen,
  onStatusToggle,
  onStatusClose,
  statusDropdownRef,
}) => {
  const { _id, title, assignedTo, priority, status, dueDate } = task;

  if (variant === "responsive") {
    return (
      <div className="flex flex-col gap-3 rounded-xl border border-(--table-border) bg-(--bg-surface) p-4">
        {/* Top Row: Title + Actions */}
        <div className="flex min-w-0 items-start justify-between gap-2">
          <p className="min-w-0 flex-1 truncate font-semibold text-(--text-primary) mt-2">
            {title}
          </p>

          <TaskAction task={task} asCell={false} />
        </div>

        {/* Middle Row: Assignee */}
        <TaskAssignee assignedTo={assignedTo} compact />

        {/* Bottom Row: Priority, Due Date & Status */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-(--table-border)">
          <div className="flex flex-wrap items-center gap-3">
            <TaskPriorityBadge priority={priority} compact />
            <TaskDueDate dueDate={dueDate} status={status} compact />
          </div>

          <TaskStatusDropdown
            taskId={_id}
            status={status}
            isOpen={isStatusOpen}
            onToggle={onStatusToggle}
            onClose={onStatusClose}
            dropdownRef={statusDropdownRef}
            align="right"
            compact
          />
        </div>
      </div>
    );
  }

  return (
    <tr className="hover:bg-(--row-hover-bg) transition-colors duration-200">
      {/* Task */}
      <td className="py-7 pl-2.5 lg:pl-5 border-b border-(--table-border)">
        <p
          className="font-semibold text-(--text-primary) text-[clamp(15px,1.9vw,16px)] truncate"
          title={title}
        >
          {title}
        </p>
      </td>

      {/* Assignee */}
      <td className="border-b border-(--table-border)">
        <TaskAssignee assignedTo={assignedTo} />
      </td>

      {/* Priority */}
      <td className="border-b border-(--table-border) text-center">
        <TaskPriorityBadge priority={priority} />
      </td>

      {/* Status */}
      <td className="border-b border-(--table-border) text-center">
        <TaskStatusDropdown
          taskId={_id}
          status={status}
          isOpen={isStatusOpen}
          onToggle={onStatusToggle}
          onClose={onStatusClose}
          dropdownRef={statusDropdownRef}
        />
      </td>

      {/* Due Date */}
      <td className="border-b border-(--table-border)">
        <TaskDueDate dueDate={dueDate} status={status} />
      </td>

      {/* Actions */}
      <TaskAction task={task} />
    </tr>
  );
};

export default memo(TaskRow);
