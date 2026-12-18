import {
  adminNavigation,
  employeeNavigation,
} from "../../../../app/constants/navigations";
import { useSelector } from "react-redux";
import NavigationTab from "./NavigationTab";
import TeamSyncLogo from "../../../../assets/TeamSync_Logo.png";

const AsideNav = ({ closeAside = () => {} }) => {
  const { employee } = useSelector((store) => store.auth);
  const navigation =
    employee?.role === "admin" ? adminNavigation : employeeNavigation;

  const handleLinkClick = () => {
    if (closeAside) closeAside();
  };

  // Desktop sidebar (visible on md+)
  const desktopSidebar = (
    <nav className="hidden md:flex w-50 flex-col gap-6 h-full bg-[--bg-surface]">
      <div className="pl-4">
        <img
          src={TeamSyncLogo}
          alt="Team-Sync"
          className="h-12 w-auto max-w-42"
        />
      </div>
      <div className="flex flex-col">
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
  );

  // Mobile drawer with overlay
  // const mobileDrawer = (
  //   <div
  //     className={`w-60 fixed inset-0 bg-opacity-30 z-40 transition-opacity duration-400 md:hidden ${
  //       isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
  //     }`}
  //     onClick={closeAside}
  //   >
  //     <nav
  //       className={`h-full w-60 bg-(--bg-surface) border-r border-(--border-color) overflow-y-auto transform transition-transform duration-300 ${
  //         isOpen ? "translate-x-0" : "-translate-x-full"
  //       }`}
  //       onClick={(e) => e.stopPropagation()}
  //     >
  //       <div className="flex flex-col mt-18">
  //         {navigation?.map((route, index) => (
  //           <NavigationTab
  //             key={index}
  //             path={route.path}
  //             Icon={route.icon}
  //             title={route.title}
  //             onClick={handleLinkClick}
  //           />
  //         ))}

  //       </div>
  //     </nav>
  //   </div>
  // );

  return (
    <>
      {desktopSidebar}
      {/* {mobileDrawer} */}
    </>
  );
};

export default AsideNav;
