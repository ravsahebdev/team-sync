import { Upload } from "lucide-react";

import PageHeader from "../../../../../shared/ui/components/PageHeader";
import DeleteConfirmModal from "../../../../../shared/ui/components/modals/DeleteConfirmModal";
import useDocuments from "../../hooks/useDocuments";
import DocumentCategories from "../components/DocumentCategories";
import DocumentFooterInfo from "../components/DocumentFooterInfo";
import DocumentSkeleton from "../components/DocumentSkeleton";
import DocumentStats from "../components/DocumentStats";
import RecentDocuments from "../components/RecentDocuments";
import UploadDocumentModal from "../components/UploadDocumentModal";

const Document = () => {
  const {
    documents,
    stats,
    activeCategory,
    setActiveCategory,
    search,
    setSearch,
    isLoading,
    isFetching,
    isError,
    refetch,
    isUploadOpen,
    setIsUploadOpen,
    handleUpload,
    isUploading,
    downloadingId,
    handleDownload,
    docToDelete,
    setDocToDelete,
    handleConfirmDelete,
    isDeleting,
  } = useDocuments();

  if (isLoading) {
    return <DocumentSkeleton />;
  }

  return (
    <main className="space-y-4 sm:space-y-5.5 pb-6 sm:pb-8">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-2.5 sm:flex-row sm:items-center sm:gap-4">
        <PageHeader
          heading="Documents"
          subtitle="Manage, organize and share your team's important files."
          className="min-w-0 flex-1"
          vw="full"
        />

        <button
          type="button"
          onClick={() => setIsUploadOpen(true)}
          className="inline-flex w-fit shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-(--primary-button-bg) px-4 py-2.5 text-xs font-semibold text-(--primary-button-text) transition hover:opacity-90 sm:text-sm"
        >
          <Upload size={16} aria-hidden="true" />
          <span className="whitespace-nowrap">Upload Document</span>
        </button>
      </div>

      <DocumentStats stats={stats} />

      <DocumentCategories
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        byCategory={stats.byCategory}
      />

      <RecentDocuments
        documents={documents}
        search={search}
        setSearch={setSearch}
        isLoading={isLoading}
        isFetching={isFetching}
        isError={isError}
        onRetry={refetch}
        onOpenUpload={() => setIsUploadOpen(true)}
        downloadingId={downloadingId}
        onDownload={handleDownload}
        onDelete={setDocToDelete}
      />

      <DocumentFooterInfo />

      {isUploadOpen && (
        <UploadDocumentModal
          isUploading={isUploading}
          onClose={() => setIsUploadOpen(false)}
          onUpload={handleUpload}
        />
      )}

      {docToDelete && (
        <DeleteConfirmModal
          title="Delete Document"
          itemName={docToDelete.title}
          isDeleting={isDeleting}
          onClose={() => {
            if (!isDeleting) setDocToDelete(null);
          }}
          onConfirm={handleConfirmDelete}
        />
      )}
    </main>
  );
};

export default Document;
