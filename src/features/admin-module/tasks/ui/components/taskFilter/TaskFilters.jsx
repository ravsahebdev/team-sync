import { memo, useCallback, useState } from "react";
import CustomDropdown from "../../../../../../shared/ui/components/dropdown/CustomDropdown";
import ResetFiltersButton from "../../../../../../shared/ui/components/filters/ResetFiltersButton";

const Filters = ({
  priority,
  setPriority,
  status,
  setStatus,
  assignedTo,
  setAssignedTo,
  employees = [],
}) => {
  const [openDropdown, setOpenDropdown] = useState(null);

  const handleResetFilters = () => {
    setPriority("");
    setStatus("");
    setAssignedTo("");

    setOpenDropdown(null);
  };

  const hasActiveFilters = Boolean(priority || status || assignedTo);

  const toggleDropdown = (dropdown) => {
    setOpenDropdown((prev) => (prev === dropdown ? null : dropdown));
  };

  const closeDropdown = useCallback(() => {
    setOpenDropdown(null);
  }, []);

  const assigneeOptions = [
    { label: "All Assignees", value: "" },
    ...employees.map((employee) => ({
      label: employee.name,
      value: employee._id,
    })),
  ];

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <CustomDropdown
          value={status}
          onChange={setStatus}
          options={[
            { label: "All Status", value: "" },
            { label: "To Do", value: "todo" },
            { label: "In Progress", value: "in-progress" },
            { label: "Completed", value: "completed" },
          ]}
          isOpen={openDropdown === "status"}
          onToggle={() => toggleDropdown("status")}
          onClose={closeDropdown}
        />

        <CustomDropdown
          value={priority}
          onChange={setPriority}
          options={[
            { label: "All Priorities", value: "" },
            { label: "High", value: "high" },
            { label: "Medium", value: "medium" },
            { label: "Low", value: "low" },
          ]}
          isOpen={openDropdown === "priority"}
          onToggle={() => toggleDropdown("priority")}
          onClose={closeDropdown}
        />

        <CustomDropdown
          value={assignedTo}
          onChange={setAssignedTo}
          options={assigneeOptions}
          isOpen={openDropdown === "assignee"}
          onToggle={() => toggleDropdown("assignee")}
          onClose={closeDropdown}
        />

        {/* Reset Filters Button */}
        <ResetFiltersButton
          hasActiveFilters={hasActiveFilters}
          onReset={handleResetFilters}
        />
      </div>
    </div>
  );
};

export default memo(Filters);
