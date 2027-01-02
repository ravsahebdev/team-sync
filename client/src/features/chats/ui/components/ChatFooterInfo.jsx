import { ShieldCheck, Wifi } from "lucide-react";

const ChatFooterInfo = ({ socketConnected = false, onlineCount = 0 }) => {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-(--border-color) bg-(--bg-surface) p-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-4">
      <div className="flex min-w-0 items-start gap-3 sm:items-center">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-(--tertiary)/10 text-(--tertiary)">
          <ShieldCheck size={20} aria-hidden="true" />
        </div>

        <div className="min-w-0">
          <p className="text-sm font-semibold text-(--text-primary)">
            Built for better teamwork
          </p>

          <p className="mt-0.5 sm:mt-1 text-xs leading-5 text-(--text-muted)">
            Real-time direct and group messaging secured by your TeamSync session.
          </p>
        </div>
      </div>

      <span className="flex w-fit shrink-0 items-center gap-1.5 pl-13 text-xs font-medium text-(--tertiary) sm:pl-0">
        <Wifi size={14} className="shrink-0" aria-hidden="true" />
        <span>
          {socketConnected
            ? `Real-time Connected · ${onlineCount} online`
            : "Connecting..."}
        </span>
      </span>
    </div>
  );
};

export default ChatFooterInfo;
