import { MessageSquarePlus } from "lucide-react";

import PageHeader from "../../../../shared/ui/components/PageHeader";
import DeleteConfirmModal from "../../../../shared/ui/components/modals/DeleteConfirmModal";
import useChats from "../../hooks/useChats";
import ChatSkeleton from "../components/ChatSkeleton";
import ChatWindow from "../components/ChatWindow";
import NewConversationModal from "../components/NewConversationModal";
import RecentConversations from "../components/RecentConversations";

const getDeleteTargetTitle = (conv, currentUserId) => {
  if (!conv) return "";
  if (conv.type === "group") return conv.name || "Untitled Group";
  const other = (conv.participants || []).find(
    (p) => String(p._id) !== String(currentUserId),
  );
  return other?.name || "this conversation";
};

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
    togglePinConversation,
    toggleMuteConversation,
    isMutatingConversation,
    conversationToDelete,
    setConversationToDelete,
    handleConfirmDeleteConversation,
    isDeletingConversation,
    emitTyping,
    typingInfo,
    onlineSet,
  } = useChats();

  if (isConversationsLoading) {
    return <ChatSkeleton />;
  }

  return (
    <main className="space-y-4 sm:space-y-5 pb-4 sm:pb-6">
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

      {/* Chat Workspace */}
      <div className="flex flex-col overflow-hidden rounded-xl sm:rounded-2xl border border-(--border-color) bg-(--bg-surface) min-[900px]:h-[calc(100vh-12.5rem)] min-[900px]:min-h-130 min-[900px]:max-h-185 min-[900px]:flex-row">
        {/* Conversation List Sidebar */}
        <aside
          className={`min-h-115 min-[900px]:min-h-0 border-b border-(--border-color) p-3.5 sm:p-4 min-[900px]:w-84 xl:w-88 min-[900px]:shrink-0 min-[900px]:border-b-0 min-[900px]:border-r ${
            selectedConversation
              ? "hidden min-[900px]:flex min-[900px]:flex-col"
              : "flex flex-col"
          }`}
        >
          <RecentConversations
            conversations={conversations}
            counts={counts}
            activeType={activeType}
            onSelectType={setActiveType}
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
          className={`min-w-0 min-h-0 flex-1 flex-col ${
            selectedConversation ? "flex" : "hidden min-[900px]:flex"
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
            onTogglePin={togglePinConversation}
            onToggleMute={toggleMuteConversation}
            onRequestDelete={setConversationToDelete}
            isMutatingConversation={isMutatingConversation}
          />
        </div>
      </div>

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

      {conversationToDelete && (
        <DeleteConfirmModal
          title="Delete Conversation"
          itemName={getDeleteTargetTitle(conversationToDelete, currentUserId)}
          isDeleting={isDeletingConversation}
          onClose={() => {
            if (!isDeletingConversation) setConversationToDelete(null);
          }}
          onConfirm={handleConfirmDeleteConversation}
        />
      )}
    </main>
  );
};

export default Chats;
