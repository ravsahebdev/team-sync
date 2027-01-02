import { MessageSquarePlus } from "lucide-react";

import PageHeader from "../../../../shared/ui/components/PageHeader";
import useChats from "../../hooks/useChats";
import ChatCategories from "../components/ChatCategories";
import ChatFooterInfo from "../components/ChatFooterInfo";
import ChatSkeleton from "../components/ChatSkeleton";
import ChatWindow from "../components/ChatWindow";
import NewConversationModal from "../components/NewConversationModal";
import RecentConversations from "../components/RecentConversations";

const Chats = () => {
  const {
    currentUserId,
    conversations,
    counts,
    activeType,
    setActiveType,
    search,
    setSearch,
    selectedConversationId,
    setSelectedConversationId,
    selectedConversation,
    messages,
    isConversationsLoading,
    isMessagesLoading,
    isNewChatOpen,
    setIsNewChatOpen,
    teammates,
    isUsersLoading,
    startDirectChat,
    isStartingDirect,
    createGroupChat,
    isCreatingGroup,
    handleSendMessage,
    isSending,
    emitTyping,
    typingInfo,
    onlineSet,
    onlineCount,
    socketConnected,
  } = useChats();

  if (isConversationsLoading) {
    return <ChatSkeleton />;
  }

  return (
    <main className="space-y-4 sm:space-y-5.5 pb-6 sm:pb-8">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-2.5 sm:flex-row sm:items-center sm:gap-4">
        <PageHeader
          heading="Messages"
          subtitle="Stay connected and collaborate with your team in real time."
          className="min-w-0 flex-1"
          vw="full"
        />

        <button
          type="button"
          onClick={() => setIsNewChatOpen(true)}
          className="inline-flex w-fit shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-(--primary-button-bg) px-4 py-2.5 text-xs font-semibold text-(--primary-button-text) transition hover:opacity-90 sm:text-sm"
        >
          <MessageSquarePlus size={16} aria-hidden="true" />
          <span className="whitespace-nowrap">New Chat</span>
        </button>
      </div>

      {/* Category Filter Cards */}
      <ChatCategories
        activeType={activeType}
        onSelectType={setActiveType}
        counts={counts}
      />

      {/* Chat Workspace */}
      <div className="flex flex-col overflow-hidden rounded-xl sm:rounded-2xl border border-(--border-color) bg-(--bg-surface) lg:flex-row">
        {/* Conversation List */}
        <aside
          className={`border-b border-(--border-color) p-3.5 sm:p-5 lg:w-85 lg:shrink-0 lg:border-b-0 lg:border-r ${
            selectedConversation ? "hidden lg:block" : "block"
          }`}
        >
          <RecentConversations
            conversations={conversations}
            currentUserId={currentUserId}
            selectedConversationId={selectedConversationId}
            onSelectConversation={setSelectedConversationId}
            search={search}
            setSearch={setSearch}
            isLoading={isConversationsLoading}
            onlineSet={onlineSet}
            onOpenNewChat={() => setIsNewChatOpen(true)}
          />
        </aside>

        {/* Active Conversation Window */}
        <div
          className={`min-w-0 flex flex-1 flex-col ${
            selectedConversation ? "flex" : "hidden lg:flex"
          }`}
        >
          <ChatWindow
            conversation={selectedConversation}
            currentUserId={currentUserId}
            messages={messages}
            isLoading={isMessagesLoading}
            onlineSet={onlineSet}
            typingInfo={typingInfo}
            onSendMessage={handleSendMessage}
            isSending={isSending}
            onTyping={emitTyping}
            onBack={() => setSelectedConversationId(null)}
            onOpenNewChat={() => setIsNewChatOpen(true)}
          />
        </div>
      </div>

      {/* Footer Information */}
      <ChatFooterInfo
        socketConnected={socketConnected}
        onlineCount={onlineCount}
      />

      {isNewChatOpen && (
        <NewConversationModal
          teammates={teammates}
          isLoadingUsers={isUsersLoading}
          onlineSet={onlineSet}
          onStartDirect={startDirectChat}
          isStartingDirect={isStartingDirect}
          onCreateGroup={createGroupChat}
          isCreatingGroup={isCreatingGroup}
          onClose={() => setIsNewChatOpen(false)}
        />
      )}
    </main>
  );
};

export default Chats;
