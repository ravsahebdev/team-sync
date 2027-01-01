import { FileCheck, FolderOpen } from "lucide-react";

const RecentDocuments = () => {
  return (
    <section className="rounded-xl sm:rounded-2xl border border-(--border-color) bg-(--bg-surface) p-3.5 sm:p-5">
      <div className="mb-4 sm:mb-5 flex items-start justify-between gap-3 sm:items-center">
        <div className="min-w-0">
          <h2 className="text-base sm:text-lg font-semibold text-(--text-primary)">
            Recent Documents
          </h2>

          <p className="mt-1 text-xs text-(--text-muted)">
            Your recently accessed workspace files.
          </p>
        </div>

        <FileCheck className="size-5 shrink-0 text-(--tertiary)" />
      </div>

      <div className="flex min-h-40 sm:min-h-52 flex-col items-center justify-center rounded-xl border border-dashed border-(--border-color) px-4 py-6 sm:px-5 sm:py-8 text-center">
        <div className="mb-3 sm:mb-4 flex size-12 sm:size-14 items-center justify-center rounded-2xl bg-(--bg-hover)">
          <FolderOpen className="size-6 sm:size-7 text-(--text-muted)" />
        </div>

        <h3 className="text-sm font-semibold text-(--text-secondary)">
          No documents available
        </h3>

        <p className="mt-1.5 sm:mt-2 max-w-sm text-xs leading-5 text-(--text-muted)">
          Your recently uploaded and shared documents will appear here once
          document management becomes available.
        </p>
      </div>
    </section>
  );
};

export default RecentDocuments;
