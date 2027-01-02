import {
  AlertCircle,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Lock,
  ShieldCheck,
} from "lucide-react";
import useChangePassword from "../../hooks/useChangePassword";

const getPasswordStrength = (password = "") => {
  if (!password) return { score: 0, label: "", barColor: "" };
  let score = 0;
  if (password.length >= 6) score += 1;
  if (password.length >= 10) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/[0-9]/.test(password) || /[^A-Za-z0-9]/.test(password)) score += 1;

  if (score <= 1) return { score: 1, label: "Weak", barColor: "bg-red-500" };
  if (score === 2) return { score: 2, label: "Fair", barColor: "bg-amber-500" };
  if (score === 3)
    return { score: 3, label: "Good", barColor: "bg-(--tertiary)" };
  return { score: 4, label: "Strong", barColor: "bg-emerald-500" };
};

const ChangePassword = () => {
  const {
    register,
    handleSubmit,
    errors,
    isPending,
    serverError,
    visibility,
    currentPasswordValue,
    newPasswordValue,
    clearServerError,
    toggleVisibility,
    onSubmit,
  } = useChangePassword();

  const strength = getPasswordStrength(newPasswordValue);

  return (
    <section className="space-y-6 rounded-2xl border border-(--border-color) bg-(--bg-surface) p-5 sm:p-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-3 border-b border-(--border-color) pb-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3.5">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-(--tertiary)/10 text-(--tertiary)">
            <KeyRound size={20} aria-hidden="true" />
          </div>

          <div>
            <h2 className="text-base font-semibold text-(--text-primary)">
              Password &amp; Security
            </h2>
            <p className="mt-0.5 text-xs text-(--text-muted)">
              Rotate your password anytime. Updating refreshes your active
              session token.
            </p>
          </div>
        </div>

        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-(--status-active-bg) px-3 py-1 text-xs font-semibold text-(--status-active-text)">
          <span className="size-1.5 rounded-full bg-(--status-active-text)" />
          <span>Session Protected</span>
        </span>
      </div>

      {/* Session Security Summary Strip */}
      <div className="flex flex-col justify-between gap-3 rounded-xl border border-(--border-color) bg-(--bg-main) p-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-(--bg-hover) text-(--tertiary)">
            <Lock size={17} aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-medium text-(--text-primary)">
              Encrypted Cookie Authentication
            </p>
            <p className="text-xs text-(--text-muted)">
              Protected by HTTP-only JWT sessions with automatic refresh token
              rotation.
            </p>
          </div>
        </div>
      </div>

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-3 text-sm text-red-400"
        >
          <AlertCircle
            size={18}
            aria-hidden="true"
            className="mt-0.5 shrink-0"
          />
          <span>{serverError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        {/* Current Password */}
        <div>
          <label
            htmlFor="settings-current-password"
            className="mb-1.5 block text-sm font-medium text-(--text-secondary)"
          >
            Current Password{" "}
            <span aria-hidden="true" className="text-red-400">
              *
            </span>
          </label>

          <div className="relative">
            <input
              id="settings-current-password"
              type={visibility.current ? "text" : "password"}
              autoComplete="current-password"
              enterKeyHint="next"
              required
              placeholder="Enter your current password"
              aria-invalid={errors.currentPassword ? "true" : "false"}
              aria-describedby={
                errors.currentPassword
                  ? "settings-current-password-error"
                  : undefined
              }
              className={`min-h-11 w-full rounded-xl border bg-(--bg-main) px-3.5 pr-11 text-base text-(--text-primary) placeholder:text-(--text-muted)/70 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--tertiary) sm:text-sm ${
                errors.currentPassword
                  ? "border-red-500/70"
                  : "border-(--border-color) focus:border-(--tertiary)"
              }`}
              {...register("currentPassword", {
                required: "Current password is required.",
                onChange: clearServerError,
              })}
            />

            <button
              type="button"
              onClick={() => toggleVisibility("current")}
              aria-pressed={visibility.current}
              aria-label="Show current password"
              title={
                visibility.current
                  ? "Hide current password"
                  : "Show current password"
              }
              className="absolute right-1.5 top-1/2 -translate-y-1/2 flex size-8 cursor-pointer items-center justify-center rounded-lg text-(--text-muted) transition hover:bg-(--bg-hover) hover:text-(--text-primary)"
            >
              {visibility.current ? (
                <EyeOff size={16} aria-hidden="true" />
              ) : (
                <Eye size={16} aria-hidden="true" />
              )}
            </button>
          </div>

          {errors.currentPassword && (
            <p
              id="settings-current-password-error"
              role="alert"
              className="mt-1.5 text-xs text-red-400"
            >
              {errors.currentPassword.message}
            </p>
          )}
        </div>

        {/* New + Confirm Password */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="settings-new-password"
              className="mb-1.5 block text-sm font-medium text-(--text-secondary)"
            >
              New Password{" "}
              <span aria-hidden="true" className="text-red-400">
                *
              </span>
            </label>

            <div className="relative">
              <input
                id="settings-new-password"
                type={visibility.next ? "text" : "password"}
                autoComplete="new-password"
                enterKeyHint="next"
                required
                placeholder="At least 6 characters"
                aria-invalid={errors.newPassword ? "true" : "false"}
                aria-describedby={
                  errors.newPassword ? "settings-new-password-error" : undefined
                }
                className={`min-h-11 w-full rounded-xl border bg-(--bg-main) px-3.5 pr-11 text-base text-(--text-primary) placeholder:text-(--text-muted)/70 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--tertiary) sm:text-sm ${
                  errors.newPassword
                    ? "border-red-500/70"
                    : "border-(--border-color) focus:border-(--tertiary)"
                }`}
                {...register("newPassword", {
                  required: "New password is required.",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters.",
                  },
                  validate: (value) =>
                    value !== currentPasswordValue ||
                    "New password must be different from current password.",
                  onChange: clearServerError,
                })}
              />

              <button
                type="button"
                onClick={() => toggleVisibility("next")}
                aria-pressed={visibility.next}
                aria-label="Show new password"
                title={
                  visibility.next ? "Hide new password" : "Show new password"
                }
                className="absolute right-1.5 top-1/2 -translate-y-1/2 flex size-8 cursor-pointer items-center justify-center rounded-lg text-(--text-muted) transition hover:bg-(--bg-hover) hover:text-(--text-primary)"
              >
                {visibility.next ? (
                  <EyeOff size={16} aria-hidden="true" />
                ) : (
                  <Eye size={16} aria-hidden="true" />
                )}
              </button>
            </div>

            {newPasswordValue && (
              <div className="mt-2 space-y-1">
                <div className="grid grid-cols-4 gap-1.5">
                  {[1, 2, 3, 4].map((step) => (
                    <span
                      key={step}
                      className={`h-1 rounded-full transition-colors ${
                        step <= strength.score
                          ? strength.barColor
                          : "bg-(--bg-hover)"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-[11px] text-(--text-muted)">
                  Strength:{" "}
                  <span className="font-medium text-(--text-secondary)">
                    {strength.label}
                  </span>
                </p>
              </div>
            )}

            {errors.newPassword && (
              <p
                id="settings-new-password-error"
                role="alert"
                className="mt-1.5 text-xs text-red-400"
              >
                {errors.newPassword.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="settings-confirm-password"
              className="mb-1.5 block text-sm font-medium text-(--text-secondary)"
            >
              Confirm Password{" "}
              <span aria-hidden="true" className="text-red-400">
                *
              </span>
            </label>

            <div className="relative">
              <input
                id="settings-confirm-password"
                type={visibility.confirm ? "text" : "password"}
                autoComplete="new-password"
                enterKeyHint="done"
                required
                placeholder="Re-enter new password"
                aria-invalid={errors.confirmPassword ? "true" : "false"}
                aria-describedby={
                  errors.confirmPassword
                    ? "settings-confirm-password-error"
                    : undefined
                }
                className={`min-h-11 w-full rounded-xl border bg-(--bg-main) px-3.5 pr-11 text-base text-(--text-primary) placeholder:text-(--text-muted)/70 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--tertiary) sm:text-sm ${
                  errors.confirmPassword
                    ? "border-red-500/70"
                    : "border-(--border-color) focus:border-(--tertiary)"
                }`}
                {...register("confirmPassword", {
                  required: "Please confirm your new password.",
                  validate: (value) =>
                    value === newPasswordValue || "Passwords do not match.",
                  onChange: clearServerError,
                })}
              />

              <button
                type="button"
                onClick={() => toggleVisibility("confirm")}
                aria-pressed={visibility.confirm}
                aria-label="Show confirm password"
                title={
                  visibility.confirm
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
                className="absolute right-1.5 top-1/2 -translate-y-1/2 flex size-8 cursor-pointer items-center justify-center rounded-lg text-(--text-muted) transition hover:bg-(--bg-hover) hover:text-(--text-primary)"
              >
                {visibility.confirm ? (
                  <EyeOff size={16} aria-hidden="true" />
                ) : (
                  <Eye size={16} aria-hidden="true" />
                )}
              </button>
            </div>

            {errors.confirmPassword && (
              <p
                id="settings-confirm-password-error"
                role="alert"
                className="mt-1.5 text-xs text-red-400"
              >
                {errors.confirmPassword.message}
              </p>
            )}
          </div>
        </div>

        {/* Submit Footer */}
        <div className="flex flex-col justify-between gap-3 border-t border-(--border-color) pt-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2 text-xs text-(--text-muted)">
            <ShieldCheck size={14} aria-hidden="true" />
            <span>
              Mix uppercase letters, numbers, and symbols for a stronger
              password.
            </span>
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="inline-flex min-h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-(--primary-button-bg) px-5 py-2 text-sm font-semibold text-(--primary-button-text) transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending && (
              <Loader2 size={16} aria-hidden="true" className="animate-spin" />
            )}
            <span>{isPending ? "Updating..." : "Update Password"}</span>
          </button>
        </div>
      </form>
    </section>
  );
};

export default ChangePassword;
