import {
  Files,
  LayoutDashboard,
  ClipboardList,
  Settings,
  MessagesSquare,
  Building2,
  Users,
  CalendarCheck,
  ContactRound,
} from "lucide-react";

export let employeeNavigation = [
  {
    path: "/home",
    title: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    path: "/home/myTask",
    title: "My-Task",
    icon: ClipboardList,
  },
  {
    path: "/home/chat",
    title: "Chats",
    icon: MessagesSquare,
  },
  {
    path: "/home/attendance",
    title: "Attendance",
    icon: CalendarCheck,
  },
  {
    path: "/home/profile",
    title: "Profile",
    icon: ContactRound,
  },
  {
    path: "/home/setting",
    title: "Settings",
    icon: Settings,
  },
];

export let adminNavigation = [
  {
    path: "/home",
    title: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    path: "/home/tasks",
    title: "Task",
    icon: ClipboardList,
  },
  {
    path: "/home/department",
    title: "Department",
    icon: Building2,
  },
  {
    path: "/home/chat",
    title: "Chats",
    icon: MessagesSquare,
  },
  {
    path: "/home/employee",
    title: "Employee",
    icon: Users,
  },
  {
    path: "/home/attendance",
    title: "Attendance",
    icon: CalendarCheck,
  },
  {
    path: "/home/document",
    title: "Documents",
    icon: Files,
  },
  {
    path: "/home/setting",
    title: "Settings",
    icon: Settings,
  },
];
