import { useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";

const defaultInputClass =
  "w-full rounded-lg border border-(--border-color) bg-(--bg-surface) px-4 py-3 text-sm text-(--text-primary) outline-0 placeholder:text-(--text-secondary) focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition";

const defaultLabelClass = "text-sm font-medium text-(--text-primary)";

const FormInput = ({
  id,
  label,
  name,
  type = "text",
  placeholder,
  register,
  errors,
  required = false,
  minLength,
  maxLength,
  pattern,
  value,
  onChange,
  inputClassName = defaultInputClass,
  labelClassName = defaultLabelClass,
  requiredClassName = "ml-1 text-red-500",
  containerClassName = "flex flex-col gap-2",
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const generatedId = useId();
  const inputId = id || name || generatedId;
  const error = name ? errors?.[name] : undefined;
  const errorId = `${inputId}-error`;

  const inputProps =
    register && name
      ? register(name, {
          required: required ? `${name} is required.` : false,
          ...(minLength && { minLength }),
          ...(pattern && { pattern }),
        })
      : {
          name,
          value,
          onChange,
          required,
        };

  return (
    <div className={containerClassName}>
      <label htmlFor={inputId} className={labelClassName}>
        {label}
        {required && (
          <span className={requiredClassName} aria-hidden="true">
            *
          </span>
        )}
      </label>

      <div className="relative">
        <input
          id={inputId}
          type={type === "password" && showPassword ? "text" : type}
          placeholder={placeholder}
          maxLength={maxLength}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          {...inputProps}
          className={`${inputClassName} ${type === "password" ? "pr-12" : ""}`.trim()}
        />

        {type === "password" && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-(--text-secondary) hover:text-(--text-primary)"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <EyeOff size={18} aria-hidden="true" />
            ) : (
              <Eye size={18} aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      {error && (
        <p
          id={errorId}
          role="alert"
          className="text-xs leading-5 text-red-500"
        >
          {error.message}
        </p>
      )}
    </div>
  );
};

export default FormInput;
