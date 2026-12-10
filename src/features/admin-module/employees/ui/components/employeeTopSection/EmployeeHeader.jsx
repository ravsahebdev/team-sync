import { UserPlus } from "lucide-react";
import PageHeader from "../../../../../../shared/ui/components/PageHeader";

const EmployeeHeader = () => {
  return (
    <PageHeader
      heading="Workforce Directory"
      subtitle="Manage your global team and organizational structure"
      actionLabel="Add Employee"
      actionIcon={UserPlus}
      goTo="/home/add-employee"
    />
  );
};

export default EmployeeHeader;
