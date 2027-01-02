import { Bell, CircleUserRound, Menu } from "lucide-react";
import SearchInput from "../../../shared/ui/components/SearchInput";
import TeamSyncLogo from "../../../assets/TeamSync_Logo.png";
import { Link } from "react-router";
import useUnreadNotificationCount from "../../../features/notifications/hooks/useUnreadNotificationCount";

const TopNav = ({ topSearch, setTopSearch, toggleAside }) => {
  const unreadCount = useUnreadNotificationCount();
  return (
    <div className="flex justify-between items-center sticky top-0 py-4 px-4.5 bg-(--bg-surface) backdrop-blur-xl border-b border-(--border-color)/40 z-50">
      <div className="lg:hidden flex shrink-0 items-center">
        <img
          src={TeamSyncLogo}
          alt="Team-Sync"
          className="h-10 w-auto max-w-37.5 object-contain"
        />
      </div>

      <div className="hidden lg:flex">
        <SearchInput
          Inputplaceholder="Search workspace..."
          searchValue={topSearch}
          onChangeHandler={setTopSearch}
          variant="gray"
        />
      </div>

      <div className="flex items-center gap-6">
        {/* Notifications */}
        <Link
          to="/home/notifications"
          aria-label={
            unreadCount > 0
              ? `Notifications (${unreadCount} unread)`
              : "Notifications"
          }
          title="Notifications"
          className="relative flex items-center justify-center rounded-full p-1 text-(--text-secondary) transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-(--tertiary) focus-visible:outline-offset-2"
        >
          <Bell size={25} />
          {unreadCount > 0 && (
            <span className="absolute -top-0.5 -right-1 flex min-w-4.5 h-4.5 items-center justify-center rounded-full bg-(--tertiary) px-1 text-[10px] font-bold leading-none text-black tabular-nums">
              {unreadCount > 99 ? "99+" : unreadCount}
            </span>
          )}
        </Link>

        {/* Profile Icon */}
        <Link
          to="/home/my-profile"
          aria-label="My Profile"
          title="My Profile"
          className="flex items-center justify-center rounded-full p-1 text-(--text-secondary) transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-(--tertiary) focus-visible:outline-offset-2"
        >
          <CircleUserRound size={28} />
        </Link>

        {/* Hamburger for ResponsiveNavigation */}
        <button
          type="button"
          aria-label="Open navigation menu"
          title="Open navigation menu"
          onClick={toggleAside}
          className="lg:hidden flex items-center justify-center rounded-full p-1 text-(--text-secondary) transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-(--tertiary) focus-visible:outline-offset-2"
        >
          <Menu size={23} />
        </button>
      </div>
    </div>
  );
};

export default TopNav;
