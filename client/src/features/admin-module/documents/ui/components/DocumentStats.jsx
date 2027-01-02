import {
  Files,
  FolderOpen,
  Users,
  ArrowUpRight,
  FileClock,
} from "lucide-react";

const DocumentStats = ({ stats }) => {
  const documentStats = [
    {
      title: "Total Documents",
      value: stats?.totalDocuments ?? "--",
      subtitle: "All workspace files",
      icon: Files,
    },
    {
      title: "Shared Files",
      value: stats?.sharedFiles ?? "--",
      subtitle: "Available to your team",
      icon: FolderOpen,
    },
    {
      title: "Team Access",
      value: stats?.teamAccess ?? "--",
      subtitle: "Collaborating members",
      icon: Users,
    },
    {
      title: "Recent Uploads",
      value: stats?.recentUploads ?? "--",
      subtitle: "Added in last 7 days",
      icon: FileClock,
    },
  ];

  return (
    <section className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-3.5 lg:gap-4">
      {documentStats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="min-w-0 rounded-xl sm:rounded-2xl border border-(--border-color) bg-(--bg-surface) p-3.5 sm:p-5 md:p-3.5 lg:p-4 xl:p-5 transition hover:border-(--tertiary)/30"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex size-9 sm:size-11 shrink-0 items-center justify-center rounded-xl bg-(--tertiary)/10 text-(--tertiary)">
                <Icon className="size-4.5 sm:size-5" aria-hidden="true" />
              </div>

              <ArrowUpRight
                size={17}
                aria-hidden="true"
                className="shrink-0 text-(--text-muted)"
              />
            </div>

            <h2 className="mt-2.5 sm:mt-3 text-xl sm:text-2xl font-bold tabular-nums text-(--text-primary)">
              {stat.value}
            </h2>

            <p className="text-xs sm:text-sm font-medium text-(--text-primary)">
              {stat.title}
            </p>

            <p className="mt-0.5 sm:mt-1 text-[11px] sm:text-xs leading-4 sm:leading-5 text-(--text-muted)">
              {stat.subtitle}
            </p>
          </div>
        );
      })}
    </section>
  );
};

export default DocumentStats;
