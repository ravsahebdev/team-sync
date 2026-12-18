import { NavLink } from "react-router";

const NavigationTab = ({ path, title, onClick, Icon }) => (
  <NavLink
    className={({ isActive }) =>
      `flex items-center gap-3 pl-5 py-3 ${
        isActive ? "border-r-3 border-(--bg-primary) bg-(--row-hover-bg)" : ""
      }`
    }
    end={path === "/home"}
    to={path}
    onClick={onClick}
  >
    <Icon size={22} />
    {title}
  </NavLink>
);

export default NavigationTab;
