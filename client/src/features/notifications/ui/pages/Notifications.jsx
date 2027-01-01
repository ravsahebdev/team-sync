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
    <div className="w-full space-y-4 sm:space-y-5.5 pb-6 sm:pb-8">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 sm:items-center sm:gap-4">
        <PageHeader
          heading="Notifications"
          subtitle="Stay updated with everything happening across your workspace."
          className="min-w-0 flex-1"
          vw="full"
        />

        <div className="mt-1 flex size-10 shrink-0 items-center justify-center rounded-xl border border-(--border-color) bg-(--bg-surface) sm:mt-0 sm:size-12">
          <BellRing className="size-5 text-(--tertiary) sm:size-5.75" />
        </div>
      </div>

      {/* Notification Preview */}
      <NotificationPreview notificationCategories={notificationCategories} />

      {/* Bottom Info Strip */}
      <div className="flex items-center justify-between gap-3 rounded-xl border border-(--border-color) bg-(--bg-surface) px-4 py-4 sm:rounded-2xl sm:px-6 sm:py-5">
        <div className="flex min-w-0 items-start gap-3 sm:items-center">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-(--tertiary)/10 text-(--tertiary)">
            <Sparkles size={20} />
          </div>

          <div className="min-w-0">
            <p className="text-sm font-semibold text-(--text-primary)">
              Stay in the loop
            </p>
            <p className="mt-0.5 text-xs leading-5 text-(--text-secondary) sm:mt-1">
              Stay informed. Stay connected. Stay productive.
            </p>
          </div>
        </div>

        <Bell size={20} className="shrink-0 text-(--tertiary)" />
      </div>
    </div>
  );
};

export default memo(Notifications);
