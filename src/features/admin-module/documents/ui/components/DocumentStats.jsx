import {
  Files,
  FolderOpen,
  Users,
  ArrowUpRight,
  FileClock,
} from "lucide-react";

const documentStats = [
  {
    title: "Total Documents",
    value: "--",
    subtitle: "All workspace files",
    icon: Files,
  },
  {
    title: "Shared Files",
    value: "--",
    subtitle: "Available to your team",
    icon: FolderOpen,
  },
  {
    title: "Team Access",
    value: "--",
    subtitle: "Collaborating members",
    icon: Users,
  },
  {
    title: "Recent Uploads",
    value: "--",
    subtitle: "Recently added files",
    icon: FileClock,
  },
];

const DocumentStats = () => {
  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {documentStats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-2xl border border-(--border-color) bg-(--bg-surface) p-5 transition hover:border-(--tertiary)/30"
          >
            <div className="flex items-center justify-between">
              <div className="flex size-11 items-center justify-center rounded-xl bg-(--tertiary)/10 text-(--tertiary)">
                <Icon size={21} />
              </div>

              <ArrowUpRight size={17} className="text-(--text-muted)" />
            </div>

            <h2 className="mt-3 text-2xl font-bold text-(--text-primary)">
              {stat.value}
            </h2>

            <p className="text-sm font-medium text-(--text-primary)">
              {stat.title}
            </p>

            <p className="mt-1 text-xs text-(--text-muted)">{stat.subtitle}</p>
          </div>
        );
      })}
    </section>
  );
};

export default DocumentStats;
