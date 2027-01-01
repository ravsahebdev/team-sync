import { useId } from "react";
import { useForm } from "react-hook-form";
import { ChevronDown, Plus, RotateCcw } from "lucide-react";

import TaskModal from "./TaskModal"; 
import ActionButton from "../../../../../../shared/ui/components/buttons/ActionButton";
import { TASK_STATUS_OPTIONS } from "../../../utils/taskStatus";
import { getErrorMessage } from "../../../utils/getErrorMessage";

const priorities = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
];

const defaultValues = {
  title: "",
  description: "",
  assignedTo: "",
  priority: "medium",
  status: "todo",
  dueDate: "",
};

const inputClass =
  "w-full rounded-lg border border-(--border-color) bg-(--bg-surface) px-4 py-3 text-sm text-(--text-primary) outline-0 placeholder:text-(--text-secondary) focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition";

const labelClass =
  "text-sm font-medium text-(--text-primary)";

const SelectField = ({
  id,
  register,
  name,
  children,
  rules,
  disabled,
  ...rest
}) => (
  <div className="relative">
    <select
      id={id}
      {...register(name, rules)}
      disabled={disabled}
      {...rest}
      className={`${inputClass} appearance-none pr-10 disabled:cursor-not-allowed disabled:opacity-60`}
    >
      {children}
    </select>

    <ChevronDown
      size={18}
      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-(--text-muted)"
      aria-hidden="true"
    />
  </div>
);

const CreateTaskModal = ({
  employees = [],
  isLoadingEmployees = false,
  isEmployeesError = false,
  onRetryEmployees,
  createTask,
  onClose,
  onCreated,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({ defaultValues });

  const formId = useId();
  const titleId = `${formId}-title`;
  const titleErrorId = `${formId}-title-error`;
  const descriptionId = `${formId}-description`;
  const descriptionCountId = `${formId}-description-count`;
  const assignedToId = `${formId}-assignedTo`;
  const assignedToErrorId = `${formId}-assignedTo-error`;
  const employeesErrorId = `${formId}-employees-error`;
  const priorityId = `${formId}-priority`;
  const statusId = `${formId}-status`;
  const dueDateId = `${formId}-dueDate`;

  const assignedToDescribedBy =
    [
      isEmployeesError && !isLoadingEmployees ? employeesErrorId : null,
      errors.assignedTo ? assignedToErrorId : null,
    ]
      .filter(Boolean)
      .join(" ") || undefined;

  const description = watch("description") || "";
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

  const handleCreate = (formData) => {
    const payload = {
      ...formData,
      title: formData.title.trim(),
      description: formData.description.trim(),
      dueDate: formData.dueDate || undefined,
    };

    createTask.mutate(payload, {
      onSuccess: (result) => {
        reset(defaultValues);
        onCreated?.(result);
      },
    });
  };

  const handleReset = () => {
    reset(defaultValues);
    createTask.reset?.();
  };

  const apiError = getErrorMessage(createTask.error);

  return (
    <TaskModal
      title="Create Task"
      subtitle="Create a task and assign it to your team."
      icon={<Plus size={22} />}
      onClose={onClose}
      isPending={createTask.isPending}
    >
      <form
        onSubmit={handleSubmit(handleCreate)}
        className="space-y-5 p-5 sm:p-6"
      >
        {/* Task title */}
        <div>
          <label htmlFor={titleId} className={labelClass}>
            Task Title <span className="text-(--danger)">*</span>
          </label>

          <input
            id={titleId}
            type="text"
            placeholder="Enter task title"
            aria-invalid={errors.title ? "true" : "false"}
            aria-describedby={errors.title ? titleErrorId : undefined}
            {...register("title", {
              required: "Task title is required.",
              validate: (value) =>
                value.trim().length > 0 || "Task title cannot be empty.",
            })}
            className={inputClass}
          />

          {errors.title && (
            <p
              id={titleErrorId}
              role="alert"
              className="mt-1.5 text-xs text-(--danger)"
            >
              {errors.title.message}
            </p>
          )}
        </div>

        {/* Description */}
        <div>
          <label htmlFor={descriptionId} className={labelClass}>
            Description
          </label>

          <textarea
            id={descriptionId}
            rows={4}
            maxLength={500}
            placeholder="Describe what needs to be done..."
            aria-describedby={descriptionCountId}
            {...register("description")}
            className={`${inputClass} resize-y`}
          />

          <p
            id={descriptionCountId}
            className="mt-1.5 text-right text-xs text-(--text-muted)"
          >
            {description.length}/500
          </p>
        </div>

        {/* Assign employee */}
        <div>
          <label htmlFor={assignedToId} className={labelClass}>
            Assign To <span className="text-(--danger)">*</span>
          </label>

          <SelectField
            id={assignedToId}
            register={register}
            name="assignedTo"
            disabled={isLoadingEmployees || isEmployeesError || employees.length === 0}
            aria-invalid={errors.assignedTo ? "true" : "false"}
            aria-describedby={assignedToDescribedBy}
            rules={{ required: "Please select an employee." }}
          >
            <option value="">
              {isLoadingEmployees
                ? "Loading employees..."
                : isEmployeesError
                  ? "Failed to load employees"
                  : employees.length === 0
                    ? "No employees available"
                    : "Select team member"}
            </option>

            {employees.map((employee) => (
              <option key={employee._id} value={employee._id}>
                {employee.name} — {employee.email}
              </option>
            ))}
          </SelectField>

          {isEmployeesError && !isLoadingEmployees && (
            <div
              id={employeesErrorId}
              role="alert"
              className="mt-1.5 flex items-center justify-between gap-2 text-xs text-(--danger)"
            >
              <span>Failed to load employees.</span>
              {onRetryEmployees && (
                <button
                  type="button"
                  onClick={() => onRetryEmployees()}
                  disabled={createTask.isPending}
                  className="font-semibold underline hover:opacity-80 disabled:opacity-50"
                >
                  Retry
                </button>
              )}
            </div>
          )}

          {errors.assignedTo && (
            <p
              id={assignedToErrorId}
              role="alert"
              className="mt-1.5 text-xs text-(--danger)"
            >
              {errors.assignedTo.message}
            </p>
          )}
        </div>

        {/* Priority, status and due date */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor={priorityId} className={labelClass}>
              Priority
            </label>

            <SelectField id={priorityId} register={register} name="priority">
              {priorities.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </SelectField>
          </div>

          <div>
            <label htmlFor={statusId} className={labelClass}>
              Status
            </label>

            <SelectField id={statusId} register={register} name="status">
              {TASK_STATUS_OPTIONS.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </SelectField>
          </div>

          <div>
            <label htmlFor={dueDateId} className={labelClass}>
              Due Date
            </label>

            <input
              id={dueDateId}
              type="date"
              min={today}
              {...register("dueDate")}
              className={inputClass}
            />
          </div>
        </div>

        {/* API error */}
        {createTask.isError && (
          <div
            role="alert"
            className="rounded-xl border border-(--danger)/30 bg-(--danger)/10 px-4 py-3"
          >
            <p className="text-sm text-(--danger)">{apiError}</p>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col-reverse gap-3 border-t border-(--border-color) pt-5 sm:flex-row sm:justify-end">
          <button
            type="button"
            disabled={createTask.isPending}
            onClick={handleReset}
            className="flex items-center justify-center gap-2 rounded-xl border border-(--border-color) px-5 py-2.5 font-semibold text-(--text-secondary) transition hover:bg-(--bg-hover) disabled:opacity-50"
          >
            <RotateCcw size={16} />
            Reset
          </button>

          <ActionButton
            label={createTask.isPending ? "Creating..." : "Create Task"}
            icon={Plus}
            type="submit"
            disabled={
              createTask.isPending ||
              isLoadingEmployees ||
              isEmployeesError ||
              employees.length === 0
            }
          />
        </div>
      </form>
    </TaskModal>
  );
};

export default CreateTaskModal;
