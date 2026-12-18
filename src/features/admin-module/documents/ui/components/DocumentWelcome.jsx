import {
  Files,
  Sparkles,
  File,
  CloudUpload,
  Users,
  ShieldCheck,
  LockKeyhole,
} from "lucide-react";

const documentFeatures = [
  {
    icon: CloudUpload,
    title: "Easy File Sharing",
    description: "Share important files with your teammates.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Keep everyone connected to shared resources.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Workspace",
    description: "Keep your team's important files organized.",
  },
];

const DocumentWelcome = () => {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-(--border-color) bg-(--bg-surface) p-6 sm:p-10">
      <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-(--tertiary)/5 blur-[90px]" />

      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="relative mb-7">
          <div className="flex size-28 items-center justify-center rounded-4xl border border-(--tertiary)/20 bg-(--tertiary)/10 shadow-[0_0_60px_rgba(214,174,85,0.08)]">
            <Files size={49} strokeWidth={1.4} className="text-(--tertiary)" />
          </div>

          <div className="absolute -right-4 -top-3 flex size-10 items-center justify-center rounded-xl border border-(--border-color) bg-(--bg-surface) shadow-lg">
            <Sparkles size={19} className="text-(--tertiary)" />
          </div>

          <div className="absolute -bottom-3 -left-4 flex size-10 items-center justify-center rounded-xl border border-(--border-color) bg-(--bg-surface) shadow-lg">
            <File size={18} className="text-(--tertiary)" />
          </div>
        </div>

        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-(--tertiary)/20 bg-(--tertiary)/10 px-3 py-1.5">
          <span className="size-1.5 rounded-full bg-(--tertiary)" />
          <span className="text-[11px] font-semibold tracking-wide text-(--tertiary)">
            SOMETHING EXCITING IS COMING
          </span>
        </div>

        <h2 className="text-2xl font-bold tracking-tight text-(--text-primary) sm:text-3xl">
          Everything in One Place.
          <span className="mt-1 block text-(--tertiary)">
            Organized. Accessible. Secure.
          </span>
        </h2>

        <p className="mt-4 max-w-lg text-sm leading-7 text-(--text-secondary)">
          We're building a centralized document workspace where your team can
          organize files, share resources and access important information
          effortlessly.
        </p>

        <div className="mt-9 grid w-full max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3">
          {documentFeatures.map((feature) => {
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

        <div className="mt-8 flex items-center gap-2 text-xs text-(--text-muted)">
          <LockKeyhole size={14} />
          <span>Document management is under development.</span>
        </div>
      </div>
    </section>
  );
};

export default DocumentWelcome;
