import { FileCheck, FolderOpen } from "lucide-react";

const RecentDocuments = () => {
  return (
    <section className="rounded-2xl border border-(--border-color) bg-(--bg-surface) p-5">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-(--text-primary)">
            Recent Documents
          </h2>

          <p className="mt-1 text-xs text-(--text-muted)">
            Your recently accessed workspace files.
          </p>
        </div>

        <FileCheck size={21} className="text-(--tertiary)" />
      </div>

      <div className="flex min-h-52 flex-col items-center justify-center rounded-xl border border-dashed border-(--border-color) px-5 py-8 text-center">
        <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-(--bg-hover)">
          <FolderOpen size={27} className="text-(--text-muted)" />
        </div>

        <h3 className="text-sm font-semibold text-(--text-secondary)">
          No documents available
        </h3>

        <p className="mt-2 max-w-sm text-xs leading-5 text-(--text-muted)">
          Your recently uploaded and shared documents will appear here once
          document management becomes available.
        </p>
      </div>
    </section>
  );
};

export default RecentDocuments;
