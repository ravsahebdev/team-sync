import { memo, useCallback, useState } from "react";
import CustomDropdown from "../../../../../../shared/ui/components/dropdown/CustomDropdown";
import ResetFiltersButton from "../../../../../../shared/ui/components/filters/ResetFiltersButton";
import { formatDepartmentLabel } from "../../../utils/formatDepartmentLabel";
import {
  EMPLOYEE_ROLE,
  EMPLOYEE_STATUS,
  ROLE_LABELS,
  STATUS_LABELS,
} from "../../../constants/employeeOptions";
import EmployeeExportCSV from "./EmployeeExportCSV";

const Filters = ({
  role,
  setRole,
  department,
  setDepartment,
  status,
  setStatus,
  departments,
  handleExport,
  exportPending,
}) => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const hasActiveFilters = Boolean(role || department || status);

  const toggleDropdown = (dropdown) => {
    setOpenDropdown((prev) => (prev === dropdown ? null : dropdown));
  };

  const closeDropdown = useCallback(() => {
    setOpenDropdown(null);
  }, []);

  const departmentData = (departments ?? []).map(({ name }) => ({
    label: formatDepartmentLabel(name),
    value: name,
  }));

  const handleResetFilters = () => {
    setRole("");
    setDepartment("");
    setStatus("");

    setOpenDropdown(null);
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
        {/* Role Filter */}
        <CustomDropdown
          value={role}
          onChange={setRole}
          options={[
            { label: "All Roles", value: "" },
            {
              label: ROLE_LABELS[EMPLOYEE_ROLE.ADMIN],
              value: EMPLOYEE_ROLE.ADMIN,
            },
            {
              label: ROLE_LABELS[EMPLOYEE_ROLE.EMPLOYEE],
              value: EMPLOYEE_ROLE.EMPLOYEE,
            },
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
            {
              label: STATUS_LABELS[EMPLOYEE_STATUS.ACTIVE],
              value: EMPLOYEE_STATUS.ACTIVE,
            },
            {
              label: STATUS_LABELS[EMPLOYEE_STATUS.INACTIVE],
              value: EMPLOYEE_STATUS.INACTIVE,
            },
          ]}
          isOpen={openDropdown === "status"}
          onToggle={() => toggleDropdown("status")}
          onClose={closeDropdown}
        />

        {/* Reset Filters Button */}
        <ResetFiltersButton
          hasActiveFilters={hasActiveFilters}
          onReset={handleResetFilters}
        />

        <EmployeeExportCSV
          handleExport={handleExport}
          exportPending={exportPending}
        />
    </div>
  );
};

export default memo(Filters);
