import { Plus } from "lucide-react";
import PageHeader from "../../../../../../shared/ui/components/PageHeader";

const AllDepartmentsHeader = () => {
  return (
    <header>
      <PageHeader
        heading="All Departments"
        subtitle="View, organize and manage all your organization's departments."
        actionLabel="Create Department"
        actionIcon={Plus}
        goTo="/home/department"
        className="flex-col sm:flex-row sm:items-center"
      />
    </header>
  );
};

export default AllDepartmentsHeader;
