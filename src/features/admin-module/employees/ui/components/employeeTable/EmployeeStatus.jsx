import { Circle } from "lucide-react";
import {
  EMPLOYEE_STATUS,
  STATUS_LABELS,
  isActiveStatus,
} from "../../../constants/employeeOptions";

const EmployeeStatus = ({ status }) => {
  const isActive = isActiveStatus(status);

  return (
    <td className="text-center border-b border-(--row-border)">
      <span
        className={`mx-auto w-fit shrink-0 flex items-center gap-2 text-sm font-semibold rounded-full px-4 py-2 ${
          isActive
            ? "bg-green-100 text-green-800"
            : "bg-red-100 text-red-400"
        }`}
      >
        <Circle size={9} fill="currentColor" />
        {isActive
          ? STATUS_LABELS[EMPLOYEE_STATUS.ACTIVE]
          : STATUS_LABELS[EMPLOYEE_STATUS.INACTIVE]}
      </span>
    </td>
  );
};

export default EmployeeStatus;
