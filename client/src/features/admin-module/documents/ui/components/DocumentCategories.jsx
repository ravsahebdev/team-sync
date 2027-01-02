import { memo } from "react";
import {
  FileText,
  FileSpreadsheet,
  Presentation,
  Image,
  Sparkles,
} from "lucide-react";

import StatsGrid from "../../../../../shared/ui/components/cards/StatsGrid";
import StatsCard from "../../../../../shared/ui/components/cards/StatsCard";

const DOCUMENT_CATEGORIES = [
  {
    key: "documents",
    title: "Documents",
    icon: FileText,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    key: "spreadsheets",
    title: "Spreadsheets",
    icon: FileSpreadsheet,
    color: "text-green-500",
    bg: "bg-green-500/10",
  },
  {
    key: "presentations",
    title: "Presentations",
    icon: Presentation,
    color: "text-orange-500",
    bg: "bg-orange-500/10",
  },
  {
    key: "media",
    title: "Media & Assets",
    icon: Image,
    color: "text-purple-500",
    bg: "bg-purple-500/10",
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

      <StatsGrid className="lg:px-0">
        {DOCUMENT_CATEGORIES.map((category) => {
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
              className={`block w-full min-w-0 cursor-pointer rounded-xl text-left transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--tertiary) ${
                isActive
                  ? "[&>div]:border-(--tertiary) [&>div]:bg-(--tertiary)/10"
                  : "[&>div]:bg-(--bg-main) hover:[&>div]:border-(--tertiary)/40"
              }`}
            >
              <StatsCard
                title={category.title}
                value={count}
                icon={category.icon}
                color={category.color}
                bg={category.bg}
              />
            </button>
          );
        })}
      </StatsGrid>
    </section>
  );
};

export default memo(DocumentCategories);
