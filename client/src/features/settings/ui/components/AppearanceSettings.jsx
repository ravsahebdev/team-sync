import { useEffect, useState } from "react";
import { Check, Monitor, Moon, Sun } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import { toggleTheme } from "../../../../shared/state/themeSlice";

const DENSITY_STORAGE_KEY = "teamsync-density";
const REDUCE_MOTION_STORAGE_KEY = "teamsync-reduce-motion";

const THEME_OPTIONS = [
  {
    key: "dark",
    title: "Dark",
    description: "Deep obsidian surfaces built for focused low-glare work.",
    icon: Moon,
    preview: {
      frameBg: "#111017",
      frameBorder: "#252433",
      sidebarBg: "#171622",
      accent: "#D4AF50",
      cardBg: "#14131D",
      cardBorder: "#262536",
      barBg: "#282738",
      mutedBarBg: "#1E1D2B",
    },
  },
  {
    key: "light",
    title: "Light",
    description: "Crisp high-contrast surfaces ideal for bright workspaces.",
    icon: Sun,
    preview: {
      frameBg: "#ffffff",
      frameBorder: "#e2e8f0",
      sidebarBg: "#f5f1e8",
      accent: "#3b5998",
      cardBg: "#f7f2e8",
      cardBorder: "#e6dfd1",
      barBg: "#dfd8c8",
      mutedBarBg: "#e8e3d8",
    },
  },
];

const readStoredDensity = () => {
  try {
    return localStorage.getItem(DENSITY_STORAGE_KEY) === "compact"
      ? "compact"
      : "comfortable";
  } catch {
    return "comfortable";
  }
};

const readStoredReduceMotion = () => {
  try {
    return localStorage.getItem(REDUCE_MOTION_STORAGE_KEY) === "true";
  } catch {
    return false;
  }
};

const AppearanceSettings = () => {
  const { mode } = useSelector((store) => store.mode);
  const dispatch = useDispatch();

  const [density, setDensity] = useState(readStoredDensity);
  const [reduceMotion, setReduceMotion] = useState(readStoredReduceMotion);

  const activeMode = (mode || "dark").toLowerCase();

  useEffect(() => {
    document.documentElement.dataset.density = density;
    try {
      localStorage.setItem(DENSITY_STORAGE_KEY, density);
    } catch {
      // Ignore storage failures
    }
  }, [density]);

  useEffect(() => {
    if (reduceMotion) {
      document.documentElement.dataset.reduceMotion = "true";
    } else {
      delete document.documentElement.dataset.reduceMotion;
    }
    try {
      localStorage.setItem(REDUCE_MOTION_STORAGE_KEY, String(reduceMotion));
    } catch {
      // Ignore storage failures
    }
  }, [reduceMotion]);

  const handleSelectTheme = (title) => {
    if (title.toLowerCase() === activeMode) return;
    dispatch(toggleTheme(title));
  };

  const handleResetDefaults = () => {
    if (activeMode !== "dark") {
      dispatch(toggleTheme("Dark"));
    }
    setDensity("comfortable");
    setReduceMotion(false);
    toast.success("Display settings reset to defaults.");
  };

  return (
    <div className="space-y-8">
      {/* Interface Theme Section */}
      <section className="space-y-4">
        <div>
          <h2 className="text-base font-semibold text-(--text-primary) sm:text-lg">
            Interface Theme
          </h2>
          <p className="mt-1 text-xs text-(--text-muted) sm:text-sm">
            Personalize how TeamSync renders across your workspace.
          </p>
        </div>

        <div
          role="group"
          aria-label="Interface theme"
          className="grid grid-cols-1 gap-4 md:grid-cols-2 sm:gap-5"
        >
          {THEME_OPTIONS.map((option) => {
            const Icon = option.icon;
            const isSelected = activeMode === option.key;
            const { preview } = option;

            return (
              <button
                key={option.key}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleSelectTheme(option.title)}
                className={`group flex cursor-pointer flex-col rounded-2xl border p-4 text-left transition sm:p-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--tertiary) ${
                  isSelected
                    ? "border-(--tertiary) bg-(--bg-surface) shadow-[0_0_0_1px_rgba(201,167,77,0.18)]"
                    : "border-(--border-color)/75 bg-(--bg-surface) hover:border-(--tertiary)/45"
                }`}
              >
                {/* Inset Miniature Workspace Mockup */}
                <div
                  aria-hidden="true"
                  className="flex h-28 w-full gap-2.5 overflow-hidden rounded-xl border p-2.5 sm:h-30"
                  style={{
                    backgroundColor: preview.frameBg,
                    borderColor: preview.frameBorder,
                  }}
                >
                  {/* Mini Sidebar */}
                  <div
                    className="flex w-14 shrink-0 flex-col gap-2 rounded-lg p-2 sm:w-16"
                    style={{ backgroundColor: preview.sidebarBg }}
                  >
                    <span
                      className="h-2.5 w-8 rounded-sm"
                      style={{ backgroundColor: preview.accent }}
                    />
                    <span
                      className="h-1.5 w-7 rounded-full"
                      style={{ backgroundColor: preview.barBg }}
                    />
                    <span
                      className="h-1.5 w-9 rounded-full opacity-75"
                      style={{ backgroundColor: preview.barBg }}
                    />
                    <span
                      className="h-1.5 w-6 rounded-full opacity-60"
                      style={{ backgroundColor: preview.barBg }}
                    />
                  </div>

                  {/* Mini Content Canvas */}
                  <div className="flex flex-1 flex-col gap-2.5 py-0.5">
                    <div className="flex items-center justify-between">
                      <span
                        className="h-2 w-18 rounded-full"
                        style={{ backgroundColor: preview.barBg }}
                      />
                      <span
                        className="size-2.5 rounded-full"
                        style={{ backgroundColor: preview.accent }}
                      />
                    </div>

                    <div className="grid flex-1 grid-cols-3 gap-2">
                      {[1, 2, 3].map((box) => (
                        <div
                          key={box}
                          className="rounded-lg border"
                          style={{
                            backgroundColor: preview.cardBg,
                            borderColor: preview.cardBorder,
                          }}
                        />
                      ))}
                    </div>

                    <span
                      className="h-2.5 w-full rounded-full"
                      style={{ backgroundColor: preview.mutedBarBg }}
                    />
                  </div>
                </div>

                {/* Card Footer Info */}
                <div className="mt-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <Icon
                        size={15}
                        aria-hidden="true"
                        className={
                          isSelected
                            ? "text-(--tertiary)"
                            : "text-(--text-secondary)"
                        }
                      />
                      <span className="text-sm font-semibold text-(--text-primary)">
                        {option.title} Theme
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-5 text-(--text-muted)">
                      {option.description}
                    </p>
                  </div>

                  <span
                    className={`flex size-6 shrink-0 items-center justify-center rounded-full border transition ${
                      isSelected
                        ? "border-(--tertiary) bg-(--tertiary) text-black"
                        : "border-(--border-color) bg-transparent text-transparent"
                    }`}
                  >
                    <Check size={13} strokeWidth={3} aria-hidden="true" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Display & Readability Section */}
      <section className="space-y-4">
        <div>
          <h2 className="text-base font-semibold text-(--text-primary) sm:text-lg">
            Display &amp; Readability
          </h2>
          <p className="mt-1 text-xs text-(--text-muted) sm:text-sm">
            Fine-tune layout spacing and motion across TeamSync views.
          </p>
        </div>

        <div className="divide-y divide-(--border-color)/60 rounded-2xl border border-(--border-color)/75 bg-(--bg-surface)">
          {/* Interface Density */}
          <div className="flex flex-col justify-between gap-3.5 p-4 sm:flex-row sm:items-center sm:px-5 sm:py-4.5">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-(--text-primary)">
                Interface Density
              </p>
              <p className="mt-0.5 text-xs leading-5 text-(--text-muted)">
                Adjust spacing in tables, task lists, and department
                directories.
              </p>
            </div>

            <div
              role="group"
              aria-label="Interface density"
              className="inline-flex w-fit shrink-0 items-center rounded-xl border border-(--border-color)/80 bg-(--bg-main) p-1"
            >
              {[
                { key: "comfortable", label: "Comfortable" },
                { key: "compact", label: "Compact" },
              ].map((item) => {
                const isActive = density === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setDensity(item.key)}
                    className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
                      isActive
                        ? "bg-(--bg-surface) text-(--tertiary) shadow-sm"
                        : "text-(--text-muted) hover:text-(--text-primary)"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Reduce Motion */}
          <label className="flex cursor-pointer items-center justify-between gap-4 p-4 sm:px-5 sm:py-4.5">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-(--text-primary)">
                Reduce Motion
              </p>
              <p className="mt-0.5 text-xs leading-5 text-(--text-muted)">
                Minimize panel transitions and micro-interaction animations.
              </p>
            </div>

            <span className="relative inline-flex shrink-0 items-center">
              <input
                type="checkbox"
                role="switch"
                checked={reduceMotion}
                onChange={(e) => setReduceMotion(e.target.checked)}
                className="peer sr-only"
              />
              <span className="h-5.5 w-10 rounded-full border border-(--border-color) bg-(--bg-main) transition peer-checked:border-(--tertiary) peer-checked:bg-(--tertiary)/25 peer-focus-visible:ring-2 peer-focus-visible:ring-(--tertiary)/50" />
              <span className="absolute left-0.5 size-4 rounded-full bg-(--text-muted) transition-transform peer-checked:translate-x-4.5 peer-checked:bg-(--tertiary)" />
            </span>
          </label>
        </div>
      </section>

      {/* Subtle Bottom Footer */}
      <div className="flex flex-col justify-between gap-3 border-t border-(--border-color)/60 pt-4 text-xs text-(--text-muted) sm:flex-row sm:items-center">
        <div className="flex items-center gap-2">
          <Monitor size={14} aria-hidden="true" />
          <span>Theme preference is saved automatically on this browser.</span>
        </div>

        <button
          type="button"
          onClick={handleResetDefaults}
          className="w-fit cursor-pointer font-medium text-(--text-secondary) transition hover:text-(--tertiary)"
        >
          Reset to defaults
        </button>
      </div>
    </div>
  );
};

export default AppearanceSettings;
