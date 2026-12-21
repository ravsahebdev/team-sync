import {
  Bell,
  ClipboardList,
  Users,
  Building2,
  BellRing,
  Sparkles,
} from "lucide-react";
import { memo } from "react";
import NotificationPreview from "../components/NotificationPreview";
import PageHeader from "../../../../shared/ui/components/PageHeader";

const notificationCategories = [
  {
    title: "All Notifications",
    count: "0",
    icon: Bell,
    active: true,
  },
  {
    title: "Tasks",
    count: "0",
    icon: ClipboardList,
  },
  {
    title: "Team Updates",
    count: "0",
    icon: Users,
  },
  {
    title: "Departments",
    count: "0",
    icon: Building2,
  },
];

const Notifications = () => {
  return (
    <div className="w-full space-y-4  sm:space-y-5.5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between">
        <PageHeader
          heading="Notifications"
          subtitle="Stay updated with everything happening across your workspace."
        />

        <div className="flex size-12 items-center justify-center rounded-xl border border-(--border-color) bg-(--bg-surface)">
          <BellRing size={23} className="text-(--tertiary)" />
        </div>
      </div>

      {/* Notification Preview */}
      <NotificationPreview notificationCategories={notificationCategories} />

      {/* Bottom Info Strip */}
      <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-(--border-color) bg-(--bg-surface) px-5 py-5 sm:flex-row sm:px-7">
        <div className="flex items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-(--tertiary)/10 text-(--tertiary)">
            <Sparkles size={20} />
          </div>

          <div>
            <p className="text-sm font-semibold text-(--text-primary)">
              Stay in the loop
            </p>
            <p className="mt-1 text-xs text-(--text-secondary)">
              Stay informed. Stay connected. Stay productive.
            </p>
          </div>
        </div>

        <Bell size={20} className="text-(--tertiary)" />
      </div>
    </div>
  );
};

export default memo(Notifications);
