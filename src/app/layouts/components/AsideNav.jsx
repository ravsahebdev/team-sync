import { useSelector } from "react-redux";
import {
  adminNavigation,
  employeeNavigation,
} from "../../constants/navigations";
import NavigationTab from "./NavigationTab";
import TeamSyncLogo from "../../../assets/TeamSync_Logo.png";

const AsideNav = ({ closeAside = () => {} }) => {
  const employeeRole = useSelector((store) => store.auth.employee?.role);

  const navigation =
    employeeRole === "admin" ? adminNavigation : employeeNavigation;

  // Desktop sidebar (visible on md+)
  const desktopSidebar = (
    <nav
      aria-label="Main navigation"
      className="hidden md:flex w-50 flex-col gap-6 h-full bg-(--bg-surface)"
    >
      <div className="pl-4">
        <img
          src={TeamSyncLogo}
          alt="Team-Sync"
          className="h-12 w-auto max-w-42"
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

  // Mobile drawer with overlay
  // const mobileDrawer = (
  //   ... tumhara existing commented mobile drawer code ...
  // );

  return (
    <>
      {desktopSidebar}
      {/* {mobileDrawer} */}
    </>
  );
};

export default AsideNav;
