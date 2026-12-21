import { ChevronUp, Minus, ChevronDown } from "lucide-react";

// Priority styling
export const getPriorityStyle = (priority) => {
  switch (priority?.toLowerCase()) {
    case "high":
      return "bg-red-500/15 text-red-400";
    case "medium":
      return "bg-amber-500/15 text-amber-400";
    case "low":
      return "bg-emerald-500/15 text-emerald-400";
    default:
      return "bg-(--bg-hover) text-(--text-secondary)";
  }
};

// Status styling
export const getStatusStyle = (status) => {
  switch (status?.toLowerCase()) {
    case "completed":
      return "bg-emerald-500/15 text-emerald-400";
    case "in-progress":
      return "bg-blue-500/15 text-blue-400";
    case "pending":
    case "todo":
      return "bg-cyan-500/15 text-cyan-400";
    default:
      return "bg-(--bg-hover) text-(--text-secondary)";
  }
};

// Priority icon
export const getPriorityIcon = (priority) => {
  switch (priority?.toLowerCase()) {
    case "high":
      return <ChevronUp size={17} strokeWidth={3} />;
    case "low":
      return <ChevronDown size={17} strokeWidth={3} />;
    default:
      return <Minus size={17} strokeWidth={3} />;
  }
};

// Employee initials
export const getInitials = (name) =>
  name
    ?.split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase() || "NA";
