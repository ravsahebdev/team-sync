import { ShieldCheck, ArrowUpRight } from "lucide-react";

const ChatFooterInfo = () => {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-(--border-color) bg-(--bg-surface) p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-(--tertiary)/10 text-(--tertiary)">
          <ShieldCheck size={20} />
        </div>

        <div>
          <p className="text-sm font-semibold text-(--text-primary)">
            Built for better teamwork
          </p>

          <p className="mt-1 text-xs text-(--text-muted)">
            A new way to keep your entire team connected.
          </p>
        </div>
      </div>

      <span className="flex items-center gap-1 text-xs font-medium text-(--tertiary)">
        More features coming soon
        <ArrowUpRight size={14} />
      </span>
    </div>
  );
};

export default ChatFooterInfo;
