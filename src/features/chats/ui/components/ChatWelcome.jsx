import {
  MessageCircle,
  Users,
  MessagesSquare,
  Send,
  Sparkles,
  Bell,
  LockKeyhole,
} from "lucide-react";

const chatFeatures = [
  {
    icon: MessageCircle,
    title: "Direct Messaging",
    description: "Connect instantly with your teammates.",
  },
  {
    icon: Users,
    title: "Team Conversations",
    description: "Bring everyone together in one place.",
  },
  {
    icon: Bell,
    title: "Stay Updated",
    description: "Never miss important team discussions.",
  },
];

const ChatWelcome = () => {
  return (
    <section className="relative flex min-h-[650px] w-full flex-col items-center justify-center overflow-hidden p-6 sm:p-10">
      {/* Background Decoration */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 size-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--tertiary)/5 blur-[100px]" />

      <div className="relative z-10 flex w-full max-w-xl flex-col items-center text-center">
        {/* Illustration */}
        <div className="relative mb-8">
          <div className="flex size-28 items-center justify-center rounded-[2rem] border border-(--tertiary)/20 bg-(--tertiary)/10 shadow-[0_0_60px_rgba(214,174,85,0.08)]">
            <MessagesSquare
              size={48}
              strokeWidth={1.4}
              className="text-(--tertiary)"
            />
          </div>

          <div className="absolute -right-4 -top-3 flex size-10 items-center justify-center rounded-xl border border-(--border-color) bg-(--bg-surface) shadow-lg">
            <Sparkles size={19} className="text-(--tertiary)" />
          </div>

          <div className="absolute -bottom-3 -left-4 flex size-10 items-center justify-center rounded-xl border border-(--border-color) bg-(--bg-surface) shadow-lg">
            <Send size={17} className="text-(--tertiary)" />
          </div>
        </div>

        {/* Main Content */}
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-(--tertiary)/20 bg-(--tertiary)/10 px-3 py-1.5">
          <span className="size-1.5 rounded-full bg-(--tertiary)" />
          <span className="text-[11px] font-semibold tracking-wide text-(--tertiary)">
            SOMETHING EXCITING IS COMING
          </span>
        </div>

        <h2 className="text-2xl font-bold tracking-tight text-(--text-primary) sm:text-3xl">
          Better Conversations.
          <span className="mt-1 block text-(--tertiary)">Stronger Teams.</span>
        </h2>

        <p className="mt-4 max-w-md text-sm leading-7 text-(--text-secondary)">
          Great teamwork starts with great communication. We're building a
          dedicated space where your team can connect, share ideas and
          collaborate effortlessly.
        </p>

        {/* Features */}
        <div className="mt-9 grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
          {chatFeatures.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-xl border border-(--border-color) bg-(--bg-main) p-4 text-left transition hover:border-(--tertiary)/30"
              >
                <div className="mb-3 flex size-9 items-center justify-center rounded-lg bg-(--tertiary)/10 text-(--tertiary)">
                  <Icon size={18} />
                </div>

                <h3 className="text-xs font-semibold text-(--text-primary)">
                  {feature.title}
                </h3>

                <p className="mt-1.5 text-[11px] leading-5 text-(--text-muted)">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom Status */}
        <div className="mt-8 flex items-center gap-2 text-xs text-(--text-muted)">
          <LockKeyhole size={14} />
          <span>Messaging functionality is under development.</span>
        </div>
      </div>
    </section>
  );
};

export default ChatWelcome;
