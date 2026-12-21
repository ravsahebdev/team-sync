import PageHeader from "../../../../shared/ui/components/PageHeader";
import ChatCategories from "../components/ChatCategories";
import ChatFooterInfo from "../components/ChatFooterInfo";
import ChatWelcome from "../components/ChatWelcome";
import RecentConversations from "../components/RecentConversations";

const Chats = () => {
  return (
    <main className="space-y-4 md:space-y-5.5 pb-8">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <PageHeader
          heading="Messages"
          subtitle="Stay connected and collaborate with your team."
        />

        <div className="flex w-fit items-center gap-2 rounded-full border border-(--tertiary)/30 bg-(--tertiary)/10 px-4 py-2">
          <span className="size-2 rounded-full bg-(--tertiary)" />

          <span className="text-xs font-semibold text-(--tertiary)">
            Coming Soon
          </span>
        </div>
      </div>

      {/* Chat Dashboard */}
      <div className="flex flex-col overflow-hidden rounded-2xl border border-(--border-color) bg-(--bg-surface)">
        {/* Conversation Categories & Recent Chats */}
        <aside className="border-b border-(--border-color) p-5">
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
