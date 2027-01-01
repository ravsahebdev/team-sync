import { useSelector } from "react-redux";
import {
  adminNavigation,
  employeeNavigation,
} from "../../constants/navigations";
import NavigationTab from "./NavigationTab";
import TeamSyncLogo from "../../../assets/TeamSync_Logo.png";

const AsideNav = ({ closeAside = () => {}, isOpen }) => {
  const employeeRole = useSelector((store) => store.auth.employee?.role);

  const navigation =
    employeeRole === "admin" ? adminNavigation : employeeNavigation;

  // Desktop sidebar (visible on lg+)
  const desktopSidebar = (
    <nav
      aria-label="Main navigation"
      className="hidden lg:flex w-44 xl:w-50 flex-col gap-6 h-full bg-(--bg-surface)"
    >
      <div className="pl-4">
        <img
          src={TeamSyncLogo}
          alt="Team-Sync"
          className="h-11.5 w-auto max-w-38"
        />
      </div>

      <div className="flex flex-col">
        {navigation.map((route) => (
          <NavigationTab
            key={route.path}
            path={route.path}
            Icon={route.icon}
            title={route.title}
            onClick={closeAside}
          />
        ))}
      </div>
    </nav>
  );

  const handleLinkClick = () => {
    if (closeAside) closeAside();
  };

  // ResponsiveNavigation drawer with overlay
  const responsiveNavigation = (
    <div
      className={`fixed inset-0 bg-black/30 z-40 transition-opacity duration-400 lg:hidden ${
        isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      onClick={closeAside}
    >
      <nav
        className={`h-full w-60 bg-(--bg-surface) border-r border-(--border-color) pr-0.5 overflow-y-auto transition-transform duration-400 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col mt-18">
          {navigation?.map((route, index) => (
            <NavigationTab
              key={index}
              path={route.path}
              Icon={route.icon}
              title={route.title}
              onClick={handleLinkClick}
            />
          ))}
        </div>
      </nav>
    </div>
  );

  return (
    <>
      {desktopSidebar}
      {responsiveNavigation}
    </>
  );
};

export default AsideNav;
