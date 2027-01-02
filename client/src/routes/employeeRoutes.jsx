import MyTasks from "../features/employee-module/myTasks/ui/pages/MyTasks";
import Profile from "../features/employee-module/profile/ui/pages/Profile";

export const employeeRoutes = [
  { path: "myTask", element: <MyTasks /> },
  { path: "profile", element: <Profile /> },
];
