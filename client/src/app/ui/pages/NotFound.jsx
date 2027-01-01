import { Link, useNavigate } from "react-router";
import {
  ArrowLeft,
  ArrowRight,
  Home,
  SearchX,
  ListChecks,
  Building2,
  Files,
  CircleCheckBig,
} from "lucide-react";

const quickLinks = [
  {
    title: "Tasks",
    description: "Manage your work",
    path: "/home/tasks",
    icon: ListChecks,
  },
  {
    title: "Departments",
    description: "Explore your teams",
    path: "/home/department",
    icon: Building2,
  },
  {
    title: "Documents",
    description: "Access shared files",
    path: "/home/document",
    icon: Files,
  },
];

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-(--bg-primary) px-5 py-8 sm:px-8 lg:px-10">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-6xl flex-col">
        {/* Header */}
        <header className="flex flex-col justify-between gap-5 border-b border-(--border-color) pb-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl border border-(--tertiary)/20 bg-(--tertiary)/10">
              <SearchX
                size={32}
                strokeWidth={1.7}
                className="text-(--tertiary)"
              />
            </div>

            <div>
              <p className="text-sm font-bold tracking-[0.12em] text-(--tertiary)">
                PAGE NOT FOUND
              </p>
              <p className="mt-1 text-lg font-medium text-(--text-secondary)">
                TeamSync Workspace
              </p>
            </div>
          </div>

          <div className="inline-flex w-fit items-center gap-2.5 rounded-full border border-(--border-color) bg-(--bg-surface) px-4 py-2.5">
            <span className="size-2 rounded-full bg-(--tertiary)" />
            <span className="font-mono text-xs font-medium tracking-wide text-(--text-primary)">
              HTTP 404 · NOT FOUND
            </span>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex flex-1 flex-col justify-center py-8 sm:py-10">
          {/* Error Heading */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <h1 className="text-5xl font-bold tracking-tight text-(--text-primary) sm:text-6xl">
              404
            </h1>

            <h2 className="text-2xl font-bold tracking-tight text-(--text-primary) sm:text-3xl">
              Looks like you're lost!
            </h2>
          </div>

          {/* Description */}
          <p className="mt-5 max-w-3xl text-base leading-7 text-(--text-secondary)">
            The page you're looking for doesn't exist or may have been moved.
            Let's get you back on track.
          </p>

          {/* Actions */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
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
        </main>

        {/* Quick Navigation */}
        <section className="border-t border-(--border-color) pt-8">
          <p className="mb-6 text-sm font-semibold tracking-wide text-(--text-secondary)">
            JUMP BACK INTO WORKSPACE
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {quickLinks.map(({ title, description, path, icon: Icon }) => (
              <Link
                key={title}
                to={path}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-(--border-color) bg-(--bg-surface) p-5 transition-all hover:border-(--tertiary)/40 hover:bg-(--bg-hover)"
              >
                <div>
                  <h3 className="text-lg font-semibold text-(--text-primary) transition-colors group-hover:text-(--tertiary)">
                    {title}
                  </h3>

                  <p className="mt-1 text-sm text-(--text-secondary)">
                    {description}
                  </p>
                </div>

                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-(--bg-hover) text-(--text-secondary) transition-colors group-hover:text-(--tertiary)">
                  <Icon size={21} strokeWidth={1.8} />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-8 flex items-center justify-center gap-2 border-t border-(--border-color) pt-6 text-xs text-(--text-muted)">
          <CircleCheckBig size={14} />
          TeamSync Workspace · Built for better teamwork
        </footer>
      </div>
    </div>
  );
};

export default NotFound;
