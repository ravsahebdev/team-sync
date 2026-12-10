import PageHeader from "../../../../../../shared/ui/components/PageHeader";

const AddEmployeeHeader = ({ isEdit = false }) => {
  return (
    <div className="mb-6">
      <PageHeader
        heading={isEdit ? "Update Employee" : "Add Employee"}
        subtitle={
          isEdit
            ? "Update employee information and manage their organizational details."
            : "Add a new member to your organization and configure their profile."
        }
      />
    </div>
  );
};

export default AddEmployeeHeader;
