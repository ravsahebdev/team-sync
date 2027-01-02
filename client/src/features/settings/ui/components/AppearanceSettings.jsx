import { Check, Monitor, Moon, Palette, Sun } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../../../../shared/state/themeSlice";

const THEME_OPTIONS = [
  {
    key: "dark",
    title: "Dark",
    description: "Deep obsidian surfaces built for focused low-glare work.",
    icon: Moon,
    preview: {
      canvas: "#141218",
      surface: "#0F0D13",
      sidebar: "#181422",
      border: "#2d3748",
      accent: "#C9A74D",
      bar: "#2b3548",
    },
  },
  {
    key: "light",
    title: "Light",
    description: "Crisp high-contrast surfaces ideal for bright workspaces.",
    icon: Sun,
    preview: {
      canvas: "#f8fafc",
      surface: "#ffffff",
      sidebar: "#eef1f5",
      border: "#cbd5e1",
      accent: "#2563eb",
      bar: "#dbe4f0",
    },
  },
];

const AppearanceSettings = () => {
  const { mode } = useSelector((store) => store.mode);
  const dispatch = useDispatch();

  const activeMode = (mode || "dark").toLowerCase();

  const handleSelectTheme = (title) => {
    if (title.toLowerCase() === activeMode) return;
    dispatch(toggleTheme(title));
  };

  return (
    <section className="space-y-6 rounded-2xl border border-(--border-color) bg-(--bg-surface) p-5 sm:p-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-3 border-b border-(--border-color) pb-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3.5">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-(--tertiary)/10 text-(--tertiary)">
            <Palette size={20} aria-hidden="true" />
          </div>

          <div>
            <h2 className="text-base font-semibold text-(--text-primary)">
              Appearance
            </h2>
            <p className="mt-0.5 text-xs text-(--text-muted)">
              Personalize how TeamSync renders across your workspace.
            </p>
          </div>
        </div>

        <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-(--tertiary)/25 bg-(--tertiary)/10 px-3 py-1 text-xs font-medium text-(--tertiary)">
          <Monitor size={13} aria-hidden="true" />
          <span className="capitalize">{activeMode} Mode</span>
        </span>
      </div>

      {/* Interactive Theme Preview Cards */}
      <div
        role="group"
        aria-label="Theme preference"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2"
      >
        {THEME_OPTIONS.map((option) => {
          const Icon = option.icon;
          const isSelected = activeMode === option.key;
          const { preview } = option;

          return (
            <button
              type="button"
              key={option.key}
              aria-pressed={isSelected}
              onClick={() => handleSelectTheme(option.title)}
              className={`group flex cursor-pointer flex-col overflow-hidden rounded-2xl border text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--tertiary) ${
                isSelected
                  ? "border-(--tertiary) bg-(--tertiary)/[0.06] shadow-(--shadow-md)"
                  : "border-(--border-color) bg-(--bg-main) hover:border-(--tertiary)/45"
              }`}
            >
              {/* Miniature UI Theme Preview */}
              <div
                aria-hidden="true"
                className="relative h-28 w-full border-b p-3"
                style={{
                  backgroundColor: preview.canvas,
                  borderColor: preview.border,
                }}
              >
                <div
                  className="flex h-full w-full overflow-hidden rounded-lg border"
                  style={{
                    backgroundColor: preview.surface,
                    borderColor: preview.border,
                  }}
                >
                  {/* Mini Sidebar */}
                  <div
                    className="flex w-12 shrink-0 flex-col gap-1.5 border-r p-2"
                    style={{
                      backgroundColor: preview.sidebar,
                      borderColor: preview.border,
                    }}
                  >
                    <span
                      className="h-2 w-6 rounded-full"
                      style={{ backgroundColor: preview.accent }}
                    />
                    <span
                      className="h-1.5 w-7 rounded-full opacity-70"
                      style={{ backgroundColor: preview.bar }}
                    />
                    <span
                      className="h-1.5 w-5 rounded-full opacity-50"
                      style={{ backgroundColor: preview.bar }}
                    />
                    <span
                      className="h-1.5 w-6 rounded-full opacity-50"
                      style={{ backgroundColor: preview.bar }}
                    />
                  </div>

                  {/* Mini Main Area */}
                  <div className="flex flex-1 flex-col gap-2 p-2.5">
                    <div className="flex items-center justify-between">
                      <span
                        className="h-2 w-16 rounded-full"
                        style={{ backgroundColor: preview.bar }}
                      />
                      <span
                        className="size-2.5 rounded-full"
                        style={{ backgroundColor: preview.accent }}
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-1.5">
                      {[1, 2, 3].map((box) => (
                        <div
                          key={box}
                          className="h-7 rounded-md border"
                          style={{
                            backgroundColor: preview.canvas,
                            borderColor: preview.border,
                          }}
                        />
                      ))}
                    </div>

                    <span
                      className="mt-auto h-3 w-full rounded-md opacity-70"
                      style={{ backgroundColor: preview.bar }}
                    />
                  </div>
                </div>
              </div>

              {/* Card Details */}
              <div className="flex items-start justify-between gap-3 p-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <Icon
                      size={16}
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
                      : "border-(--border-color) bg-(--bg-surface) text-transparent"
                  }`}
                >
                  <Check size={13} strokeWidth={3} aria-hidden="true" />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Footer Note */}
      <div className="flex items-center gap-2 border-t border-(--border-color) pt-4 text-xs text-(--text-muted)">
        <Monitor size={14} aria-hidden="true" />
        <span>Theme preference is saved automatically on this browser.</span>
      </div>
    </section>
  );
};

export default AppearanceSettings;
