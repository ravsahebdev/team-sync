import Chats from "../features/chats/ui/pages/Chats";
import HomePage from "../features/dashboard/ui/pages/HomePage";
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
];
