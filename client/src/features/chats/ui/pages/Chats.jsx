import PageHeader from "../../../../shared/ui/components/PageHeader";
import ChatCategories from "../components/ChatCategories";
import ChatFooterInfo from "../components/ChatFooterInfo";
import ChatWelcome from "../components/ChatWelcome";
import RecentConversations from "../components/RecentConversations";

const Chats = () => {
  return (
    <main className="space-y-4 sm:space-y-5.5 pb-6 sm:pb-8">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-2.5 sm:flex-row sm:items-center sm:gap-4">
        <PageHeader
          heading="Messages"
          subtitle="Stay connected and collaborate with your team."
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

      {/* Chat Dashboard */}
      <div className="flex flex-col overflow-hidden rounded-xl sm:rounded-2xl border border-(--border-color) bg-(--bg-surface)">
        {/* Conversation Categories & Recent Chats */}
        <aside className="border-b border-(--border-color) p-3.5 sm:p-5 lg:p-6">
          <ChatCategories />
          <RecentConversations />
        </aside>

        {/* Main Welcome Section */}
        <ChatWelcome />
      </div>

      {/* Footer Information */}
      <ChatFooterInfo />
    </main>
  );
};

export default Chats;
