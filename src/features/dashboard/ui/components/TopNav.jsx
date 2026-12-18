import { Bell, CircleUserRound, Menu } from "lucide-react";
import SearchInput from "../../../../shared/ui/components/SearchInput";

import TeamSyncLogo from "../../../../assets/TeamSync_Logo.png";
import { useNavigate } from "react-router";

const TopNav = ({ topSearch, setTopSearch, toggleAside }) => {
  const navigate = useNavigate();

  return (
    <div className="flex justify-between items-center sticky top-0 left-0 py-4 px-4.5 bg-(--bg-surface)/70 backdrop-blur-xl border-b border-(--border-color)/40 z-50">
      <div className="md:hidden flex shrink-0 items-center">
        <img
          src={TeamSyncLogo}
          alt="Team-Sync"
          className="h-10 w-auto max-w-37.5 object-contain"
        />
      </div>

      {/* Search Input from shared component */}
      <SearchInput
        Inputplaceholder="Search workspace..."
        searchValue={topSearch}
        onChangeHandler={setTopSearch}
        variant="gray"
      />

      <div className="flex items-center gap-6">
        <Bell
          size={25}
          className="cursor-pointer"
          title="Notification"
          onClick={() => navigate("/home/notifications")}
        />

        {/* Profile Icon */}
        <button
          type="button"
          onClick={() => navigate("/home/my-profile")}
          className="flex items-center justify-center rounded-full p-1 text-(--text-secondary) transition-colors cursor-pointer"
          title="My Profile"
        >
          <CircleUserRound size={28} />
        </button>

        {/* Hamburger for mobile */}
        <Menu
          size={23}
          className="cursor-pointer md:hidden"
          onClick={toggleAside}
        />
      </div>
    </div>
  );
};

export default TopNav;
