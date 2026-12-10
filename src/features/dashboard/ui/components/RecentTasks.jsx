import { memo } from "react";
import { List, ArrowRight, ChevronUp, Minus, ChevronDown } from "lucide-react";
import TaskRow from "./TaskRow";
import ActionButton from "../../../../shared/ui/components/ActionButton";

const RecentTasks = ({ recentTasks = [] }) => {
  const getPriorityStyle = (priority) => {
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

  const getStatusStyle = (status) => {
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

  const getPriorityIcon = (priority) => {
    switch (priority?.toLowerCase()) {
      case "high":
        return <ChevronUp size={17} strokeWidth={3} />;
      case "low":
        return <ChevronDown size={17} strokeWidth={3} />;
      default:
        return <Minus size={17} strokeWidth={3} />;
    }
  };

  const getInitials = (name) =>
    name
      ?.split(" ")
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "NA";

  return (
    <section className="w-full overflow-hidden rounded-2xl border border-(--border-color) bg-(--bg-surface) p-5 sm:p-7">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <List size={27} strokeWidth={2.5} className="text-(--text-primary)" />
          <h2 className="text-lg font-bold text-(--text-primary) sm:text-xl">
            Recent Tasks
          </h2>
        </div>

        <ActionButton
          label="View All"
          icon={ArrowRight}
          iconPosition="right"
          goTo="/home/tasks"
          className="px-3 py-2"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <div className="min-w-162.5">
          {/* Table Header */}
          <div className="grid grid-cols-[2fr_1.5fr_1.2fr_1fr] items-center rounded-xl bg-(--bg-hover) px-5 py-3 text-sm font-semibold text-(--text-secondary)">
            <span>Task Title</span>
            <span>Assigned To</span>
            <span>Priority</span>
            <span>Status</span>
          </div>
          <TaskRow
            getPriorityStyle={getPriorityStyle}
            getStatusStyle={getStatusStyle}
            getPriorityIcon={getPriorityIcon}
            getInitials={getInitials}
            recentTasks={recentTasks}
          />
        </div>
      </div>
    </section>
  );
};

export default memo(RecentTasks);
