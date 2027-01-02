import {
  Bell,
  ClipboardList,
  Users,
  Building2,
  BellRing,
  Sparkles,
} from "lucide-react";
import { memo, useMemo } from "react";
import NotificationPreview from "../components/NotificationPreview";
import PageHeader from "../../../../shared/ui/components/PageHeader";
import useNotifications from "../../hooks/useNotifications";

const Notifications = () => {
  const {
    notifications,
    counts,
    activeCategory,
    setActiveCategory,
    unreadOnly,
    setUnreadOnly,
    isLoading,
    isFetching,
    isError,
    refetch,
    hasReadNotifications,
    markAsRead,
    isMarkingRead,
    markAllAsRead,
    isMarkingAllRead,
    deleteNotification,
    isDeleting,
    clearRead,
    isClearingRead,
  } = useNotifications();

  const notificationCategories = useMemo(
    () => [
      {
        key: "all",
        title: "All Notifications",
        count: counts.all,
        icon: Bell,
        active: activeCategory === "all",
      },
      {
        key: "tasks",
        title: "Tasks",
        count: counts.tasks,
        icon: ClipboardList,
        active: activeCategory === "tasks",
      },
      {
        key: "team",
        title: "Team Updates",
        count: counts.team,
        icon: Users,
        active: activeCategory === "team",
      },
      {
        key: "departments",
        title: "Departments",
        count: counts.departments,
        icon: Building2,
        active: activeCategory === "departments",
      },
    ],
    [counts, activeCategory],
  );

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

        <div className="relative mt-1 flex size-10 shrink-0 items-center justify-center rounded-xl border border-(--border-color) bg-(--bg-surface) sm:mt-0 sm:size-12">
          <BellRing className="size-5 text-(--tertiary) sm:size-5.75" />
          {counts.unread > 0 && (
            <span className="absolute -top-1.5 -right-1.5 flex min-w-5 h-5 items-center justify-center rounded-full bg-(--tertiary) px-1 text-[10px] font-bold text-black tabular-nums">
              {counts.unread > 99 ? "99+" : counts.unread}
            </span>
          )}
        </div>
      </div>

      {/* Notification Center */}
      <NotificationPreview
        notificationCategories={notificationCategories}
        notifications={notifications}
        unreadCount={counts.unread}
        unreadOnly={unreadOnly}
        setUnreadOnly={setUnreadOnly}
        onSelectCategory={setActiveCategory}
        isLoading={isLoading}
        isFetching={isFetching}
        isError={isError}
        onRetry={refetch}
        hasReadNotifications={hasReadNotifications}
        onMarkAsRead={markAsRead}
        isMarkingRead={isMarkingRead}
        onMarkAllAsRead={markAllAsRead}
        isMarkingAllRead={isMarkingAllRead}
        onDelete={deleteNotification}
        isDeleting={isDeleting}
        onClearRead={clearRead}
        isClearingRead={isClearingRead}
      />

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
              Customize which updates you receive anytime from Settings.
            </p>
          </div>
        </div>

        <Bell size={20} className="shrink-0 text-(--tertiary)" />
      </div>
    </div>
  );
};

export default memo(Notifications);
