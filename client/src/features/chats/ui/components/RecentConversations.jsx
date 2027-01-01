import { MessageCircle } from "lucide-react";

const RecentConversations = () => {
  return (
    <div className="mt-4 sm:mt-5 lg:mt-6 border-t border-(--border-color) pt-4 sm:pt-5">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-(--text-muted)">
          Recent Conversations
        </p>
      </div>

      <div className="flex flex-col items-center rounded-xl border border-dashed border-(--border-color) px-3.5 py-5 sm:px-4 sm:py-6 text-center">
        <div className="mb-2 flex size-10 sm:size-12 items-center justify-center rounded-full bg-(--bg-hover)">
          <MessageCircle className="size-5 sm:size-5.5 text-(--text-muted)" />
        </div>

        <p className="text-sm font-medium text-(--text-secondary)">
          No conversations yet
        </p>

        <p className="mt-1 max-w-sm text-xs leading-5 text-(--text-muted)">
          Your team conversations will appear here once messaging is available.
        </p>
      </div>
    </div>
  );
};

export default RecentConversations;
