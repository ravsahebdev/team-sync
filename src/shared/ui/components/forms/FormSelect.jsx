import { useId } from "react";
import { ChevronDown } from "lucide-react";

const defaultSelectClass =
  "w-full appearance-none rounded-lg border border-(--border-color) bg-(--bg-surface) px-4 py-3 pr-10 text-sm text-(--text-primary) outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500";

const defaultLabelClass = "text-sm font-medium text-(--text-primary)";

const FormSelect = ({
  id,
  label,
  name,
  options = [],
  placeholder = "Select option",
  register,
  errors,
  required = false,
  value,
  onChange,
  selectClassName = defaultSelectClass,
  labelClassName = defaultLabelClass,
  requiredClassName = "ml-1 text-red-500",
  containerClassName = "flex flex-col gap-2",
}) => {
  const generatedId = useId();
  const selectId = id || name || generatedId;
  const error = name ? errors?.[name] : undefined;
  const errorId = `${selectId}-error`;

  const selectProps =
    register && name
      ? {
          defaultValue: "",
          ...register(name, {
            required: required ? `${label} is required` : false,
          }),
        }
      : {
          name,
          value,
          onChange,
          required,
        };

  return (
    <div className={containerClassName}>
      <label htmlFor={selectId} className={labelClassName}>
        {label}
        {required && (
          <span className={requiredClassName} aria-hidden="true">
            *
          </span>
        )}
      </label>

      <div className="relative">
        <select
          id={selectId}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          {...selectProps}
          className={selectClassName}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}

          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <ChevronDown
          size={17}
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-(--text-secondary)"
        />
      </div>

      {error && (
        <p
          id={errorId}
          className="text-xs leading-5 text-red-500"
          role="alert"
        >
          {error.message}
        </p>
      )}
    </div>
  );
};

export default FormSelect;
