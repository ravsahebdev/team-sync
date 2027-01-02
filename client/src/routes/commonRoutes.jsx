import Chats from "../features/chats/ui/pages/Chats";
import DashboardPage from "../features/dashboard/ui/pages/DashboardPage";
import Document from "../features/admin-module/documents/ui/pages/Document";
import Attendance from "../features/employee-module/attendance/ui/pages/Attendance";
import Notifications from "../features/notifications/ui/pages/Notifications";
import MyProfile from "../features/profile/ui/pages/MyProfile";
import Setting from "../features/settings/ui/pages/Setting";

export let commonRoutes = [
  {
    path: "",
    element: <DashboardPage />,
  },
  {
    path: "my-profile",
    element: <MyProfile />,
  },
  {
    path: "chat",
    element: <Chats />,
  },
  {
    path: "setting",
    element: <Setting />,
  },
  {
    path: "notifications",
    element: <Notifications />,
  },
  {
    path: "attendance",
    element: <Attendance />,
  },
  {
    path: "document",
    element: <Document />,
  },
];
