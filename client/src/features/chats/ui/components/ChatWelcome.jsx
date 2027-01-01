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
    <section className="relative flex min-h-[420px] sm:min-h-[520px] lg:min-h-[600px] xl:min-h-[650px] w-full flex-col items-center justify-center overflow-hidden px-4 py-8 sm:px-8 sm:py-10 lg:p-10">
      {/* Background Decoration */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 size-56 sm:size-72 md:size-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--tertiary)/5 blur-[100px]" />

      <div className="relative z-10 flex w-full max-w-xl lg:max-w-2xl flex-col items-center text-center">
        {/* Illustration */}
        <div className="relative mb-6 sm:mb-8">
          <div className="flex size-22 sm:size-26 md:size-28 items-center justify-center rounded-[1.5rem] sm:rounded-[2rem] border border-(--tertiary)/20 bg-(--tertiary)/10 shadow-[0_0_60px_rgba(214,174,85,0.08)]">
            <MessagesSquare
              strokeWidth={1.4}
              className="size-10 sm:size-11 md:size-12 text-(--tertiary)"
            />
          </div>

          <div className="absolute -right-3 -top-2.5 sm:-right-4 sm:-top-3 flex size-8.5 sm:size-10 items-center justify-center rounded-xl border border-(--border-color) bg-(--bg-surface) shadow-lg">
            <Sparkles className="size-4 sm:size-[19px] text-(--tertiary)" />
          </div>

          <div className="absolute -bottom-2.5 -left-3 sm:-bottom-3 sm:-left-4 flex size-8.5 sm:size-10 items-center justify-center rounded-xl border border-(--border-color) bg-(--bg-surface) shadow-lg">
            <Send className="size-3.5 sm:size-[17px] text-(--tertiary)" />
          </div>
        </div>

        {/* Main Content */}
        <div className="mb-3 inline-flex max-w-full items-center justify-center gap-2 rounded-full border border-(--tertiary)/20 bg-(--tertiary)/10 px-2.5 py-1 sm:px-3 sm:py-1.5">
          <span className="size-1.5 shrink-0 rounded-full bg-(--tertiary)" />
          <span className="text-[10px] sm:text-[11px] font-semibold tracking-wide text-(--tertiary)">
            SOMETHING EXCITING IS COMING
          </span>
        </div>

        <h2 className="text-[clamp(1.375rem,4vw,1.875rem)] leading-tight font-bold tracking-tight text-(--text-primary)">
          Better Conversations.
          <span className="mt-1 block text-(--tertiary)">Stronger Teams.</span>
        </h2>

        <p className="mt-3 sm:mt-4 max-w-md text-xs sm:text-sm leading-6 sm:leading-7 text-(--text-secondary)">
          Great teamwork starts with great communication. We're building a
          dedicated space where your team can connect, share ideas and
          collaborate effortlessly.
        </p>

        {/* Features */}
        <div className="mt-6 sm:mt-8 lg:mt-9 grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
          {chatFeatures.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-xl border border-(--border-color) bg-(--bg-main) p-3.5 sm:p-4 text-left transition hover:border-(--tertiary)/30"
              >
                <div className="mb-2.5 sm:mb-3 flex size-9 items-center justify-center rounded-lg bg-(--tertiary)/10 text-(--tertiary)">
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
        <div className="mt-6 sm:mt-8 flex items-center justify-center gap-2 text-center text-[11px] sm:text-xs text-(--text-muted)">
          <LockKeyhole size={14} className="shrink-0" />
          <span>Messaging functionality is under development.</span>
        </div>
      </div>
    </section>
  );
};

export default ChatWelcome;
