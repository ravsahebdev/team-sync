
import { Link, useNavigate } from "react-router";
import {
  ArrowLeft,
  ArrowRight,
  Home,
  ShieldX,
  LockKeyhole,
  CircleCheckBig,
} from "lucide-react";

const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-(--bg-primary) px-5 py-8 sm:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-6xl flex-col">

        {/* Header */}
        <header className="flex items-center justify-between gap-4 border-b border-(--border-color) pb-6">
          <div className="flex items-center gap-4">
            <div className="flex size-14 items-center justify-center rounded-2xl border border-(--tertiary)/20 bg-(--tertiary)/10">
              <ShieldX size={29} className="text-(--tertiary)" />
            </div>

            <div>
              <p className="text-sm font-bold tracking-[0.12em] text-(--tertiary)">
                ACCESS RESTRICTED
              </p>
              <p className="mt-1 text-lg font-medium text-(--text-secondary)">
                TeamSync Workspace
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-(--border-color) bg-(--bg-surface) px-4 py-2.5">
            <span className="size-2 rounded-full bg-(--tertiary)" />
            <span className="font-mono text-xs text-(--text-primary)">
              HTTP 403 · FORBIDDEN
            </span>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex flex-1 items-center justify-center py-12">
          <div className="flex w-full max-w-2xl flex-col items-center text-center">

            {/* Illustration */}
            <div className="relative mb-8 flex size-30 items-center justify-center rounded-3xl border border-(--border-color) bg-(--bg-surface)">
              <div className="absolute inset-3 rounded-2xl border border-(--tertiary)/10" />

              <LockKeyhole
                size={70}
                strokeWidth={1.3}
                className="text-(--tertiary)"
              />

              <div className="absolute -bottom-3 -right-3 flex size-10 items-center justify-center rounded-xl border border-(--border-color) bg-(--bg-primary)">
                <ShieldX size={22} className="text-(--tertiary)" />
              </div>
            </div>

            {/* Heading */}
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
              <h1 className="text-6xl font-bold tracking-tight text-(--tertiary) sm:text-7xl">
                403
              </h1>

              <h2 className="text-2xl font-bold text-(--text-primary) sm:text-3xl">
                Access Denied!
              </h2>
            </div>

            <p className="mt-5 max-w-xl text-base leading-7 text-(--text-secondary)">
              You don't have permission to access this page.
              Please contact your administrator if you believe
              this is a mistake.
            </p>

            {/* Actions */}
            <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
              <Link
                to="/home"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-(--primary-button-bg) px-6 py-3.5 text-sm font-semibold text-(--primary-button-text) transition-all hover:brightness-110 active:scale-[0.98]"
              >
                <Home size={18} />
                Go to Dashboard
                <ArrowRight size={17} />
              </Link>

              <button
                type="button"
                onClick={() => navigate(-1)}
                className="inline-flex items-center justify-center gap-3 rounded-xl border border-(--border-color) bg-(--bg-surface) px-6 py-3.5 text-sm font-semibold text-(--text-primary) transition-colors hover:bg-(--bg-hover)"
              >
                <ArrowLeft size={18} />
                Go Back
              </button>
            </div>

            <p className="mt-7 text-sm text-(--text-muted)">
              Need Help? Contact your administrator.
            </p>
          </div>
        </main>

        {/* Footer */}
        <footer className="flex items-center justify-center gap-2 border-t border-(--border-color) pt-6 text-xs text-(--text-muted)">
          <CircleCheckBig size={14} />
          TeamSync Workspace · Built for better teamwork
        </footer>

      </div>
    </div>
  );
};

export default Unauthorized;
