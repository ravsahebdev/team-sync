import { useCallback, useMemo, useState } from "react";
import {
  Download,
  FileCheck,
  FileSpreadsheet,
  FileText,
  FolderOpen,
  Image,
  Loader2,
  Lock,
  Presentation,
  RefreshCw,
  Trash2,
  Upload,
  Users,
} from "lucide-react";

import { useSelector } from "react-redux";
import SearchInput from "../../../../../shared/ui/components/SearchInput";
import CustomDropdown from "../../../../../shared/ui/components/dropdown/CustomDropdown";

const CATEGORY_ICONS = {
  documents: FileText,
  spreadsheets: FileSpreadsheet,
  presentations: Presentation,
  media: Image,
};

const formatFileSize = (bytes = 0) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const RecentDocuments = ({
  documents = [],
  activeCategory = "all",
  onSelectCategory,
  byCategory = {},
  totalDocuments = 0,
  search = "",
  setSearch,
  isLoading = false,
  isFetching = false,
  isError = false,
  onRetry,
  onOpenUpload,
  downloadingId = null,
  onDownload,
  onDelete,
}) => {
  const currentUser = useSelector((store) => store.auth.employee);
  const currentUserId = currentUser?._id ?? currentUser?.id;
  const isAdmin = currentUser?.role === "admin";
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);

  const toggleCategoryDropdown = useCallback(() => {
    setIsCategoryOpen((prev) => !prev);
  }, []);

  const closeCategoryDropdown = useCallback(() => {
    setIsCategoryOpen(false);
  }, []);

  const categoryOptions = useMemo(() => {
    const items = [
      { value: "all", name: "All Categories", count: totalDocuments ?? 0 },
      { value: "documents", name: "Documents", count: byCategory.documents ?? 0 },
      {
        value: "spreadsheets",
        name: "Spreadsheets",
        count: byCategory.spreadsheets ?? 0,
      },
      {
        value: "presentations",
        name: "Presentations",
        count: byCategory.presentations ?? 0,
      },
      { value: "media", name: "Media & Assets", count: byCategory.media ?? 0 },
    ];

    return items.map((item) => ({
      value: item.value,
      label: (
        <span className="inline-flex items-center gap-2">
          <span>{item.name}</span>
          <span className="rounded-md bg-(--bg-main) px-1.5 py-0.5 text-[11px] font-semibold tabular-nums text-(--text-muted)">
            {item.count}
          </span>
        </span>
      ),
    }));
  }, [byCategory, totalDocuments]);

  const hasActiveFilter = Boolean(search.trim()) || activeCategory !== "all";

  return (
    <section className="rounded-xl sm:rounded-2xl border border-(--border-color) bg-(--bg-surface) p-3.5 sm:p-5">
      <div className="mb-4 sm:mb-5 flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h2 className="text-base sm:text-lg font-semibold text-(--text-primary)">
              Workspace Documents
            </h2>
            <FileCheck className="size-4.5 shrink-0 text-(--tertiary)" aria-hidden="true" />
          </div>

          <p className="mt-1 text-xs text-(--text-muted)">
            {isFetching && !isLoading
              ? "Refreshing documents..."
              : "Download, share, and manage uploaded workspace files."}
          </p>
        </div>

        <div className="flex w-full flex-col gap-2.5 sm:flex-row sm:items-center lg:w-auto">
          <div className="w-full sm:w-64">
            <SearchInput
              Inputplaceholder="Search documents..."
              ariaLabel="Search documents"
              searchValue={search}
              onChangeHandler={setSearch}
              variant="full"
            />
          </div>

          <div className="shrink-0">
            <CustomDropdown
              value={activeCategory}
              onChange={onSelectCategory}
              options={categoryOptions}
              isOpen={isCategoryOpen}
              onToggle={toggleCategoryDropdown}
              onClose={closeCategoryDropdown}
            />
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((row) => (
            <div key={row} className="h-16 w-full rounded-xl skeleton-shimmer" />
          ))}
        </div>
      ) : isError ? (
        <div className="flex min-h-40 flex-col items-center justify-center rounded-xl border border-dashed border-(--border-color) px-4 py-8 text-center">
          <p className="text-sm font-semibold text-(--text-primary)">
            Failed to load documents.
          </p>
          <button
            type="button"
            onClick={() => onRetry()}
            className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-(--border-color) bg-(--bg-main) px-3.5 py-2 text-xs font-medium text-(--text-primary) hover:bg-(--bg-hover)"
          >
            <RefreshCw size={14} aria-hidden="true" />
            <span>Retry</span>
          </button>
        </div>
      ) : documents.length === 0 ? (
        <div className="flex min-h-40 sm:min-h-52 flex-col items-center justify-center rounded-xl border border-dashed border-(--border-color) px-4 py-6 sm:px-5 sm:py-8 text-center">
          <div className="mb-3 sm:mb-4 flex size-12 sm:size-14 items-center justify-center rounded-2xl bg-(--bg-hover)">
            <FolderOpen className="size-6 sm:size-7 text-(--text-muted)" />
          </div>

          <h3 className="text-sm font-semibold text-(--text-secondary)">
            {hasActiveFilter
              ? "No matching documents found"
              : "No documents uploaded yet"}
          </h3>

          <p className="mt-1.5 sm:mt-2 max-w-sm text-xs leading-5 text-(--text-muted)">
            {hasActiveFilter
              ? "Try a different keyword or switch back to All Categories."
              : "Upload PDFs, spreadsheets, slides, or media assets to share them securely with your team."}
          </p>

          {hasActiveFilter ? (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                onSelectCategory?.("all");
              }}
              className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-(--border-color) bg-(--bg-main) px-4 py-2 text-xs font-semibold text-(--text-primary) transition hover:bg-(--bg-hover)"
            >
              <span>Reset Filters</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenUpload}
              className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-(--primary-button-bg) px-4 py-2 text-xs font-semibold text-(--primary-button-text) transition hover:opacity-90"
            >
              <Upload size={14} aria-hidden="true" />
              <span>Upload First Document</span>
            </button>
          )}
        </div>
      ) : (
        <ul className="divide-y divide-(--border-color)/60 rounded-xl border border-(--border-color) bg-(--bg-main)">
          {documents.map((doc) => {
            const Icon = CATEGORY_ICONS[doc.category] || FileText;
            const isDownloading = downloadingId === doc._id;

            return (
              <li
                key={doc._id}
                className="flex flex-col justify-between gap-3 p-3.5 transition-colors hover:bg-(--row-hover-bg)/50 sm:flex-row sm:items-center sm:p-4"
              >
                <div className="flex min-w-0 flex-1 items-start gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-(--tertiary)/10 text-(--tertiary)">
                    <Icon size={19} aria-hidden="true" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="truncate text-sm font-semibold text-(--text-primary)">
                        {doc.title}
                      </p>
                      <span className="inline-flex items-center gap-1 rounded-full border border-(--border-color) bg-(--bg-surface) px-2 py-0.5 text-[10px] font-medium text-(--text-secondary)">
                        {doc.visibility === "admin" ? (
                          <>
                            <Lock size={10} aria-hidden="true" />
                            <span>Admin Only</span>
                          </>
                        ) : (
                          <>
                            <Users size={10} aria-hidden="true" />
                            <span>Team</span>
                          </>
                        )}
                      </span>
                    </div>

                    <p className="mt-0.5 truncate text-xs text-(--text-muted)">
                      {doc.originalName} · {formatFileSize(doc.size)} ·{" "}
                      {doc.uploadedBy?.name || "Unknown"} ·{" "}
                      {new Date(doc.createdAt).toLocaleDateString()}
                    </p>

                    {doc.description && (
                      <p className="mt-1 line-clamp-1 text-xs text-(--text-secondary)">
                        {doc.description}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    disabled={Boolean(downloadingId)}
                    onClick={() => onDownload(doc)}
                    aria-label={`Download ${doc.title}`}
                    className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-(--border-color) bg-(--bg-surface) px-3 text-xs font-medium text-(--text-primary) transition hover:border-(--tertiary)/50 hover:text-(--tertiary) disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isDownloading ? (
                      <Loader2 size={14} className="animate-spin" aria-hidden="true" />
                    ) : (
                      <Download size={14} aria-hidden="true" />
                    )}
                    <span>{isDownloading ? "Downloading..." : "Download"}</span>
                  </button>

                  {(isAdmin ||
                    String(doc.uploadedBy?._id || doc.uploadedBy) ===
                      String(currentUserId)) && (
                    <button
                      type="button"
                      onClick={() => onDelete(doc)}
                      aria-label={`Delete ${doc.title}`}
                      title="Delete document"
                      className="flex size-9 cursor-pointer items-center justify-center rounded-lg border border-(--border-color) bg-(--bg-surface) text-(--text-muted) transition hover:border-red-500/40 hover:text-red-400"
                    >
                      <Trash2 size={14} aria-hidden="true" />
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
};

export default RecentDocuments;
