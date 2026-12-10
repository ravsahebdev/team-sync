import { memo, useCallback, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import CustomDropdown from "./CustomDropdown";

const Filters = ({
  role,
  setRole,
  department,
  setDepartment,
  status,
  setStatus,
  getDepartmentsData,
}) => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const hasActiveFilters = Boolean(role || department || status);

  const toggleDropdown = (dropdown) => {
    setOpenDropdown((prev) => (prev === dropdown ? null : dropdown));
  };

  const closeDropdown = useCallback(() => {
    setOpenDropdown(null);
  }, []);

  const departmentData = (getDepartmentsData ?? []).map(({ name }) => ({
    label: name.charAt(0).toUpperCase() + name.slice(1).toLowerCase(),
    value: name,
  }));

  const handleResetFilters = () => {
    setRole("");
    setDepartment("");
    setStatus("");

    setOpenDropdown(null);
  };

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        {/* Filters Button */}
        {/* Reset Filters Button */}
        <button
          type="button"
          onClick={handleResetFilters}
          className={`flex items-center cursor-pointer gap-2  
            ${hasActiveFilters && "bg-(--bg-surface)"}  
           text-(--text-secondary) transition-colors  hover:bg-(--bg-hover)
           rounded-lg border border-(--border-color) px-3 py-2.5
           `}
        >
          <SlidersHorizontal size={18} />
          <span>Reset Filters</span>
        </button>

        {/* Role Filter */}
        <CustomDropdown
          value={role}
          onChange={setRole}
          options={[
            { label: "All Roles", value: "" },
            { label: "Admin", value: "admin" },
            { label: "Employee", value: "employee" },
          ]}
          isOpen={openDropdown === "role"}
          onToggle={() => toggleDropdown("role")}
          onClose={closeDropdown}
        />

        {/* Department Filter */}
        <CustomDropdown
          value={department}
          onChange={setDepartment}
          options={[{ label: "All Departments", value: "" }, ...departmentData]}
          isOpen={openDropdown === "department"}
          onToggle={() => toggleDropdown("department")}
          onClose={closeDropdown}
        />

        {/* Status Filter */}
        <CustomDropdown
          value={status}
          onChange={setStatus}
          options={[
            { label: "All Status", value: "" },
            { label: "Active", value: "active" },
            { label: "Inactive", value: "inactive" },
          ]}
          isOpen={openDropdown === "status"}
          onToggle={() => toggleDropdown("status")}
          onClose={closeDropdown}
        />
      </div>
    </div>
  );
};

export default memo(Filters);
