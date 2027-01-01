import { Monitor, Moon, Palette, Sun, Check } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../../../../shared/state/themeSlice";

const THEMES = [
  { title: "Light", icon: Sun },
  { title: "Dark", icon: Moon },
];

const AppearanceSettings = () => {
  const { mode } = useSelector((store) => store.mode);
  const dispatch = useDispatch();

  const handleTheme = (title) => {
    if (title.toLowerCase() === mode) return;
    dispatch(toggleTheme(title));
  };

  return (
    <section
      id="appearance"
      className="space-y-4 rounded-2xl border border-(--border-color) bg-(--bg-surface) p-5 sm:p-6"
    >
      <div className="flex items-center gap-3 border-b border-(--border-color) pb-4">
        <div className="flex size-10 items-center justify-center rounded-xl bg-(--tertiary)/10 text-(--tertiary)">
          <Palette size={20} />
        </div>

        <div>
          <h2 className="font-semibold text-(--text-primary)">Appearance</h2>
          <p className="text-xs text-(--text-muted)">
            Customize how TeamSync looks on your device.
          </p>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-(--text-primary)">
            Theme Preference
          </p>
          <p className="mt-1 text-xs text-(--text-muted)">
            Choose your preferred interface theme.
          </p>
        </div>

        <div
          role="group"
          aria-label="Theme Preference"
          className="inline-flex w-full items-center gap-1 rounded-xl border border-(--border-color) bg-(--bg-main) p-1 sm:w-auto"
        >
          {THEMES.map((theme) => {
            const Icon = theme.icon;
            const isSelected = mode === theme.title.toLowerCase();

            return (
              <button
                type="button"
                key={theme.title}
                aria-pressed={isSelected}
                className={`flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition sm:flex-none sm:px-4 ${
                  isSelected
                    ? "bg-(--tertiary)/10 text-(--tertiary) shadow-sm"
                    : "text-(--text-muted) hover:bg-(--bg-hover) hover:text-(--text-primary)"
                }`}
                onClick={() => handleTheme(theme.title)}
              >
                <Icon size={15} />
                <span>{theme.title}</span>
                {isSelected && <Check size={13} />}
              </button>
            );
          })}
        </div>
      </div>  

      <div className="flex items-center gap-2 border-t border-(--border-color) pt-3 text-xs text-(--text-muted)">
        <Monitor size={14} />
        <span>Active theme: {mode ? themeLabel(mode) : "Default"}.</span>
      </div>
    </section>
  );
};

function themeLabel(mode) {
  return mode.charAt(0).toUpperCase() + mode.slice(1);
}

export default AppearanceSettings;
