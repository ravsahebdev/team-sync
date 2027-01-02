import {
  FileText,
  FileSpreadsheet,
  Presentation,
  Image,
  Sparkles,
} from "lucide-react";

const DOCUMENT_CATEGORIES = [
  {
    key: "documents",
    title: "Documents",
    description: "PDFs, Word files and text documents.",
    icon: FileText,
  },
  {
    key: "spreadsheets",
    title: "Spreadsheets",
    description: "Excel sheets, reports and data files.",
    icon: FileSpreadsheet,
  },
  {
    key: "presentations",
    title: "Presentations",
    description: "Slides, proposals and presentations.",
    icon: Presentation,
  },
  {
    key: "media",
    title: "Media & Assets",
    description: "Images, graphics and shared resources.",
    icon: Image,
  },
];

const DocumentCategories = ({
  activeCategory = "all",
  onSelectCategory,
  byCategory = {},
}) => {
  return (
    <section className="rounded-xl sm:rounded-2xl border border-(--border-color) bg-(--bg-surface) p-3.5 sm:p-5">
      <div className="mb-4 sm:mb-5 flex flex-col justify-between gap-2.5 sm:flex-row sm:items-center sm:gap-4">
        <div className="min-w-0">
          <h2 className="text-base sm:text-lg font-semibold text-(--text-primary)">
            Document Categories
          </h2>

          <p className="mt-1 text-xs text-(--text-muted)">
            Click a category to filter your workspace files.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onSelectCategory("all")}
          className={`flex w-fit shrink-0 cursor-pointer items-center gap-1.5 sm:gap-2 rounded-full px-3 py-1 sm:py-1.5 text-xs font-medium whitespace-nowrap transition ${
            activeCategory === "all"
              ? "bg-(--tertiary)/15 text-(--tertiary)"
              : "border border-(--border-color) bg-(--bg-main) text-(--text-secondary) hover:text-(--text-primary)"
          }`}
        >
          <Sparkles size={14} className="shrink-0" aria-hidden="true" />
          <span>{activeCategory === "all" ? "Showing All Files" : "Show All"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
        {DOCUMENT_CATEGORIES.map((category) => {
          const Icon = category.icon;
          const isActive = activeCategory === category.key;
          const count = byCategory[category.key] ?? 0;

          return (
            <button
              type="button"
              key={category.key}
              aria-pressed={isActive}
              onClick={() =>
                onSelectCategory(isActive ? "all" : category.key)
              }
              className={`group min-w-0 cursor-pointer rounded-xl border p-4 xl:p-5 text-left transition hover:-translate-y-0.5 ${
                isActive
                  ? "border-(--tertiary) bg-(--tertiary)/10"
                  : "border-(--border-color) bg-(--bg-main) hover:border-(--tertiary)/40"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex size-10 sm:size-12 items-center justify-center rounded-xl bg-(--tertiary)/10 text-(--tertiary) transition group-hover:bg-(--tertiary)/15">
                  <Icon className="size-5 sm:size-5.5" aria-hidden="true" />
                </div>

                <span className="rounded-lg bg-(--bg-surface) px-2 py-0.5 text-xs font-semibold tabular-nums text-(--text-secondary)">
                  {count}
                </span>
              </div>

              <h3 className="mt-3 sm:mt-4 text-sm font-semibold text-(--text-primary)">
                {category.title}
              </h3>

              <p className="mt-1.5 sm:mt-2 text-xs leading-5 text-(--text-muted)">
                {category.description}
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default DocumentCategories;
