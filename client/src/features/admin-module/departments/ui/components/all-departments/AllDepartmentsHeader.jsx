import { Plus } from "lucide-react";
import PageHeader from "../../../../../../shared/ui/components/PageHeader";

const AllDepartmentsHeader = () => {
  return (
    <header>
      <PageHeader
        heading="All Departments"
        subtitle="View and manage your organization's departments."
        actionLabel="Create Department"
        actionIcon={Plus}
        goTo="/home/department"
        className="flex-col items-start sm:flex-row sm:items-center"
        vw="full"
      />
    </header>
  );
};

export default AllDepartmentsHeader;
