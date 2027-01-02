import {
  AlertCircle,
  ArrowRight,
  Building2,
  Eye,
  EyeOff,
  KanbanSquare,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import TeamSyncLogo from "../../../../assets/TeamSync_Logo.png";
import ElectricBlueWaveGlow from "../../../../assets/ElectricBlueWaveGlow.png";

const WORKSPACE_HIGHLIGHTS = [
  {
    icon: KanbanSquare,
    title: "Unified Task & Sprint Tracking",
    description: "Manage list and Kanban boards with live team progress.",
  },
  {
    icon: Building2,
    title: "Structured Departments & Teams",
    description: "Organize managers, members, and roles in one directory.",
  },
  {
    icon: ShieldCheck,
    title: "Role-Based Workspace Security",
    description: "Admin-provisioned accounts with protected session access.",
  },
];

const LoginPage = () => {
  const {
    register,
    handleSubmit,
    errors,
    isSubmitting,
    activeLoginMode,
    authError,
    clearAuthError,
    showPassword,
    togglePasswordVisibility,
    onLoginSubmit,
    onDemoLogin,
  } = useAuth();

  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen w-full bg-(--bg-main) text-(--text-primary) grid lg:grid-cols-2">
      {/* Left Brand Panel (Desktop) */}
      <aside className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-[#080B14] text-slate-100 p-10 xl:p-14 border-r border-white/10">
        {/* Background Wave Visual */}
        <img
          src={ElectricBlueWaveGlow}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 size-full object-cover opacity-55 select-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#080B14]/88 via-[#080B14]/55 to-[#080B14]/95"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -left-24 size-96 rounded-full bg-blue-600/20 blur-3xl"
        />

        {/* Brand Header */}
        <div className="relative z-10 flex items-center justify-between gap-4">
          <img
            src={TeamSyncLogo}
            alt="TeamSync"
            className="h-10 w-auto object-contain"
          />
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200 backdrop-blur-md">
            <span className="size-1.5 rounded-full bg-blue-400" />
            Workspace Portal
          </span>
        </div>

        {/* Hero Copy & Capability Highlights */}
        <div className="relative z-10 my-auto py-10 max-w-lg">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blue-400">
            Team Operations Platform
          </p>
          <h2 className="mt-4 text-3xl xl:text-4xl font-bold tracking-tight leading-tight text-white">
            Keep your teams, tasks, and departments in sync.
          </h2>
          <p className="mt-4 text-sm xl:text-base leading-relaxed text-slate-300">
            Sign in to access your organization&apos;s workspace, track
            deliverables, and collaborate across departments in one place.
          </p>

          <ul className="mt-8 space-y-3.5">
            {WORKSPACE_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.title}
                  className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-md"
                >
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 border border-blue-400/25 text-blue-300">
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-300/90">
                      {item.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Footer */}
        <div className="relative z-10 flex items-center justify-between text-xs text-slate-400">
          <p>© {currentYear} TeamSync</p>
          <p>Internal Enterprise Workspace</p>
        </div>
      </aside>

      {/* Right Sign-In Panel */}
      <main className="relative flex flex-col justify-center items-center px-5 py-8 sm:px-8 lg:px-12 overflow-y-auto">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 inset-x-0 h-56 bg-gradient-to-b from-blue-600/8 to-transparent lg:hidden"
        />

        <div className="relative z-10 w-full max-w-[420px]">
          {/* Mobile Brand Header */}
          <div className="mb-7 flex flex-col items-center lg:hidden">
            <img
              src={TeamSyncLogo}
              alt="TeamSync"
              className="h-10 w-auto object-contain"
            />
          </div>

          {/* Auth Card */}
          <div className="rounded-2xl border border-(--border-color) bg-(--bg-surface) p-6 sm:p-8 shadow-(--shadow-md)">
            <div className="mb-6">
              <h1 className="text-2xl font-bold tracking-tight text-(--text-primary)">
                Sign in to your account
              </h1>
              <p className="mt-1.5 text-sm leading-relaxed text-(--text-muted)">
                Use the work email and password provided by your administrator.
              </p>
            </div>

            {/* Server Auth Error Alert */}
            {authError && (
              <div
                role="alert"
                className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-3 text-sm text-red-400"
              >
                <AlertCircle
                  size={18}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0"
                />
                <span>{authError}</span>
              </div>
            )}

            <form
              onSubmit={handleSubmit(onLoginSubmit)}
              noValidate
              className="space-y-5"
            >
              {/* Work Email */}
              <div>
                <label
                  htmlFor="login-email"
                  className="mb-1.5 block text-sm font-medium text-(--text-secondary)"
                >
                  Work email <span aria-hidden="true" className="text-red-400">*</span>
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-(--text-muted)"
                  />
                  <input
                    id="login-email"
                    type="email"
                    autoComplete="username"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="next"
                    required
                    placeholder="name@company.com"
                    aria-invalid={errors.email ? "true" : "false"}
                    aria-describedby={
                      errors.email ? "login-email-error" : undefined
                    }
                    className={`min-h-12 w-full rounded-xl border bg-(--bg-surface) pl-10.5 pr-4 text-base text-(--text-primary) placeholder:text-(--text-muted)/70 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${
                      errors.email
                        ? "border-red-500/70"
                        : "border-(--border-color) hover:border-(--text-muted)/60 focus:border-blue-500"
                    }`}
                    {...register("email", {
                      required: "Work email is required.",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Enter a valid work email address.",
                      },
                      onChange: clearAuthError,
                    })}
                  />
                </div>

                {errors.email && (
                  <p
                    id="login-email-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                  >
                    <AlertCircle size={14} aria-hidden="true" className="shrink-0" />
                    <span>{errors.email.message}</span>
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="login-password"
                  className="mb-1.5 block text-sm font-medium text-(--text-secondary)"
                >
                  Password <span aria-hidden="true" className="text-red-400">*</span>
                </label>

                <div className="relative">
                  <Lock
                    size={18}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-(--text-muted)"
                  />
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    enterKeyHint="done"
                    required
                    placeholder="Enter your password"
                    aria-invalid={errors.password ? "true" : "false"}
                    aria-describedby={
                      errors.password ? "login-password-error" : undefined
                    }
                    className={`min-h-12 w-full rounded-xl border bg-(--bg-surface) pl-10.5 pr-12 text-base text-(--text-primary) placeholder:text-(--text-muted)/70 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${
                      errors.password
                        ? "border-red-500/70"
                        : "border-(--border-color) hover:border-(--text-muted)/60 focus:border-blue-500"
                    }`}
                    {...register("password", {
                      required: "Password is required.",
                      onChange: clearAuthError,
                    })}
                  />
                  <button
                    type="button"
                    onClick={togglePasswordVisibility}
                    aria-pressed={showPassword}
                    aria-label="Show password"
                    title={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 flex size-9 items-center justify-center rounded-lg text-(--text-muted) transition-colors hover:bg-(--row-hover-bg) hover:text-(--text-primary) cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-500"
                  >
                    {showPassword ? (
                      <EyeOff size={18} aria-hidden="true" />
                    ) : (
                      <Eye size={18} aria-hidden="true" />
                    )}
                  </button>
                </div>

                {errors.password && (
                  <p
                    id="login-password-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                  >
                    <AlertCircle size={14} aria-hidden="true" className="shrink-0" />
                    <span>{errors.password.message}</span>
                  </p>
                )}
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="min-h-12 w-full rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500 active:scale-[0.99] disabled:opacity-65 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
              >
                {activeLoginMode === "credentials" ? (
                  <>
                    <Loader2 size={18} aria-hidden="true" className="animate-spin" />
                    <span>Signing in...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In</span>
                    <ArrowRight size={18} aria-hidden="true" />
                  </>
                )}
              </button>
            </form>

            {/* 1-Click Live Demo Access */}
            <div className="mt-5">
              <div className="relative flex items-center justify-center">
                <div className="w-full border-t border-(--border-color)/70" />
                <span className="inline-flex shrink-0 items-center gap-1.5 bg-(--bg-surface) px-3 text-[11px] font-medium uppercase tracking-wider text-(--text-muted)">
                  <Sparkles size={12} aria-hidden="true" className="text-(--tertiary)" />
                  Quick Demo Access
                </span>
                <div className="w-full border-t border-(--border-color)/70" />
              </div>

              <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => onDemoLogin("admin")}
                  className="min-h-11 rounded-xl border border-(--border-color) bg-(--bg-main) px-3 py-2 text-xs sm:text-sm font-semibold text-(--text-primary) transition hover:border-blue-500/60 hover:bg-blue-500/10 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                >
                  {activeLoginMode === "admin" ? (
                    <Loader2 size={16} aria-hidden="true" className="animate-spin text-blue-400" />
                  ) : (
                    <ShieldCheck size={16} aria-hidden="true" className="shrink-0 text-blue-400" />
                  )}
                  <span className="truncate">Demo Admin</span>
                </button>

                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => onDemoLogin("employee")}
                  className="min-h-11 rounded-xl border border-(--border-color) bg-(--bg-main) px-3 py-2 text-xs sm:text-sm font-semibold text-(--text-primary) transition hover:border-(--tertiary)/60 hover:bg-(--tertiary)/10 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                >
                  {activeLoginMode === "employee" ? (
                    <Loader2 size={16} aria-hidden="true" className="animate-spin text-(--tertiary)" />
                  ) : (
                    <UserRound size={16} aria-hidden="true" className="shrink-0 text-(--tertiary)" />
                  )}
                  <span className="truncate">Demo Employee</span>
                </button>
              </div>
            </div>

            {/* Admin-Provisioned Workspace Notice */}
            <div className="mt-5 border-t border-(--border-color)/70 pt-4 flex items-start gap-2.5 text-xs leading-relaxed text-(--text-muted)">
              <ShieldCheck
                size={16}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-blue-400"
              />
              <p>
                Access is managed by your workspace administrator. Contact your
                admin if you need an account or a password reset.
              </p>
            </div>
          </div>

          {/* Mobile Footer */}
          <p className="mt-6 text-center text-xs text-(--text-muted) lg:hidden">
            © {currentYear} TeamSync · Internal Enterprise Workspace
          </p>
        </div>
      </main>
    </div>
  );
};

export default LoginPage;
