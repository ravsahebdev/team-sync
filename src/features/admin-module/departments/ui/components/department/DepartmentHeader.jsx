import { Building2 } from "lucide-react";
import PageHeader from "../../../../../../shared/ui/components/PageHeader";

const DepartmentHeader = () => {
  return (
    <PageHeader
      heading="Department Management"
      subtitle="Build teams, assign ownership, and organize your workforce."
      actionLabel="All Departments"
      actionIcon={Building2}
      goTo="/home/all-departments"
      className="flex-col sm:flex-row sm:items-center"
    />
  );
};

export default DepartmentHeader;
