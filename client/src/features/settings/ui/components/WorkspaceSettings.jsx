import { Building2, ChevronRight, Clock, Globe, Laptop } from "lucide-react";

const WorkspaceSettings = () => {
  return (
    <section
      id="workspace"
      className="space-y-5 rounded-2xl border border-(--border-color) bg-(--bg-surface) p-5 sm:p-6"
    >
      <div className="flex items-center gap-3 border-b border-(--border-color) pb-5">
        <div className="flex size-11 items-center justify-center rounded-xl bg-(--tertiary)/10 text-(--tertiary)">
          <Building2 size={21} />
        </div>

        <div>
          <h2 className="font-semibold text-(--text-primary)">
            Workspace Settings
          </h2>
          <p className="text-xs text-(--text-muted)">
            Manage your organization's workspace preferences.
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {[
          {
            icon: Globe,
            title: "Organization Preferences",
            description: "Manage workspace-wide preferences.",
          },
          {
            icon: Clock,
            title: "Default Task Settings",
            description: "Configure default task behavior for your team.",
          },
          {
            icon: Laptop,
            title: "Workspace Access",
            description: "Manage how members access your workspace.",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex cursor-not-allowed items-center justify-between gap-4 rounded-xl border border-(--border-color) bg-(--bg-main) p-4 opacity-70"
            >
              <div className="flex items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-(--bg-hover) text-(--text-secondary)">
                  <Icon size={19} />
                </div>

                <div>
                  <p className="text-sm font-medium text-(--text-primary)">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs text-(--text-muted)">
                    {item.description}
                  </p>
                </div>
              </div>

              <ChevronRight size={18} className="text-(--text-muted)" />
            </div>
          );
        })}
      </div>

      <p className="border-t border-(--border-color) pt-4 text-xs text-(--text-muted)">
        Workspace configuration will be available for authorized admins.
      </p>
    </section>
  );
};

export default WorkspaceSettings;
