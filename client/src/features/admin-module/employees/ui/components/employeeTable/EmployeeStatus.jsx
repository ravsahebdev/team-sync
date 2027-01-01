import { Circle } from "lucide-react";
import {
  EMPLOYEE_STATUS,
  STATUS_LABELS,
  isActiveStatus,
} from "../../../constants/employeeOptions";

const EmployeeStatus = ({ status, asCell = true, compact = false }) => {
  const isActive = isActiveStatus(status);

  const badge = (
    <span
      className={`${asCell ? "mx-auto" : ""} w-fit shrink-0 flex items-center ${
        compact ? "gap-1.5 text-xs px-3 py-1" : "gap-2 text-sm px-4 py-2"
      } font-semibold rounded-full ${
        isActive ? "bg-green-100 text-green-800" : "bg-red-100 text-red-400"
      }`}
    >
      <Circle size={compact ? 7 : 9} fill="currentColor" />
      {isActive
        ? STATUS_LABELS[EMPLOYEE_STATUS.ACTIVE]
        : STATUS_LABELS[EMPLOYEE_STATUS.INACTIVE]}
    </span>
  );

  if (!asCell) {
    return badge;
  }

  return (
    <td className="text-center border-b border-(--row-border)">{badge}</td>
  );
};

export default EmployeeStatus;
