import Chats from "../features/chats/ui/pages/Chats";
import HomePage from "../features/dashboard/ui/pages/HomePage";
import Notifications from "../features/notifications/ui/pages/Notifications";
import MyProfile from "../features/profile/ui/pages/MyProfile";
import Setting from "../features/settings/ui/pages/Setting";

export let commonRoutes = [
  {
    path: "",
    element: <HomePage />,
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
];
