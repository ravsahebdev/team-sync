import { Building2 } from "lucide-react";
import PageHeader from "../../../../../../shared/ui/components/PageHeader";

const DepartmentHeader = () => {
  return (
    <PageHeader
      heading="Department Management"
      subtitle="Build teams, assign roles, and organize your workforce."
      actionLabel="All Departments"
      actionIcon={Building2}
      goTo="/home/all-departments"
      className="flex-col items-start sm:flex-row sm:items-center"
      vw="full"
    />
  );
};

export default DepartmentHeader;
