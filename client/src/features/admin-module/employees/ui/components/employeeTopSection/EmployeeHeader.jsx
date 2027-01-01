import { UserPlus } from "lucide-react";
import PageHeader from "../../../../../../shared/ui/components/PageHeader";
import { EMPLOYEE_ROUTES } from "../../../constants/employeeRoutes";

const EmployeeHeader = () => {
  return (
    <PageHeader
      heading="Workforce Directory"
      subtitle="Manage your global team and organizational structure"
      actionLabel="Add Employee"
      actionIcon={UserPlus}
      goTo={EMPLOYEE_ROUTES.ADD}
      className="flex-col items-start sm:flex-row sm:items-center"
      vw="full"
    />
  );
};

export default EmployeeHeader;
