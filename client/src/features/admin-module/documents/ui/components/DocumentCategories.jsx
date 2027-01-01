import {
  FileText,
  FileSpreadsheet,
  Presentation,
  Image,
  Sparkles,
} from "lucide-react";

const documentCategories = [
  {
    title: "Documents",
    description: "PDFs, Word files and text documents.",
    icon: FileText,
  },
  {
    title: "Spreadsheets",
    description: "Excel sheets, reports and data files.",
    icon: FileSpreadsheet,
  },
  {
    title: "Presentations",
    description: "Slides, proposals and presentations.",
    icon: Presentation,
  },
  {
    title: "Media & Assets",
    description: "Images, graphics and shared resources.",
    icon: Image,
  },
];

const DocumentCategories = () => {
  return (
    <section className="rounded-xl sm:rounded-2xl border border-(--border-color) bg-(--bg-surface) p-3.5 sm:p-5">
      <div className="mb-4 sm:mb-5 flex flex-col justify-between gap-2.5 sm:flex-row sm:items-center sm:gap-4">
        <div className="min-w-0">
          <h2 className="text-base sm:text-lg font-semibold text-(--text-primary)">
            Document Categories
          </h2>

          <p className="mt-1 text-xs text-(--text-muted)">
            Keep your workspace files organized.
          </p>
        </div>

        <span className="flex w-fit shrink-0 items-center gap-1.5 sm:gap-2 rounded-full bg-(--tertiary)/10 px-3 py-1 sm:py-1.5 text-xs font-medium whitespace-nowrap text-(--tertiary)">
          <Sparkles size={14} className="shrink-0" />
          Organized Workspace
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
        {documentCategories.map((category) => {
          const Icon = category.icon;

          return (
            <div
              key={category.title}
              className="group min-w-0 rounded-xl border border-(--border-color) bg-(--bg-main) p-4 xl:p-5 transition hover:-translate-y-1 hover:border-(--tertiary)/40"
            >
              <div className="flex size-10 sm:size-12 items-center justify-center rounded-xl bg-(--tertiary)/10 text-(--tertiary) transition group-hover:bg-(--tertiary)/15">
                <Icon className="size-5 sm:size-5.5" />
              </div>

              <h3 className="mt-3 sm:mt-4 text-sm font-semibold text-(--text-primary)">
                {category.title}
              </h3>

              <p className="mt-1.5 sm:mt-2 text-xs leading-5 text-(--text-muted)">
                {category.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default DocumentCategories;
