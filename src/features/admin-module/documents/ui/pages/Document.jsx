import PageHeader from "../../../../../shared/ui/components/PageHeader";
import DocumentCategories from "../components/DocumentCategories";
import DocumentFooterInfo from "../components/DocumentFooterInfo";
import DocumentStats from "../components/DocumentStats";
import DocumentWelcome from "../components/DocumentWelcome";
import RecentDocuments from "../components/RecentDocuments";

const Document = () => {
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

        <div className="flex w-fit shrink-0 items-center gap-2 rounded-full border border-(--tertiary)/30 bg-(--tertiary)/10 px-3.5 py-1.5 sm:px-4 sm:py-2">
          <span className="size-2 shrink-0 rounded-full bg-(--tertiary)" />

          <span className="whitespace-nowrap text-xs font-semibold text-(--tertiary)">
            Coming Soon
          </span>
        </div>
      </div>

      <DocumentStats />

      <DocumentCategories />

      <RecentDocuments />

      <DocumentWelcome />

      <DocumentFooterInfo />
    </main>
  );
};

export default Document;
