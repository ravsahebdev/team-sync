import DepartmentFormHeader from "./DepartmentFormHeader";
import DepartmentBasicInfo from "./DepartmentBasicInfo";
import DepartmentManager from "./DepartmentManager";
import DepartmentEmployees from "./DepartmentEmployees";
import DepartmentFormActions from "./DepartmentFormActions";

const CreateDepartment = ({
  formData,
  setFormData,
  employees = [],
  filteredEmployees = [],
  selectedManager,
  search,
  setSearch,
  handleEmployeeToggle,
  resetForm,
  handleSubmit,
  isPending = false,
  isEditMode,
}) => {
  return (
    <section className="overflow-hidden rounded-2xl border border-(--border-color) bg-(--bg-surface) shadow-(--shadow-md)">
      <DepartmentFormHeader />

      <form onSubmit={handleSubmit} className="space-y-7 p-5 sm:p-6">
        <DepartmentBasicInfo formData={formData} setFormData={setFormData} />

        <div className="h-px bg-(--border-color)" />

        <DepartmentManager
          employees={employees}
          formData={formData}
          setFormData={setFormData}
          selectedManager={selectedManager}
        />

        <div className="h-px bg-(--border-color)" />

        <DepartmentEmployees
          employees={employees}
          filteredEmployees={filteredEmployees}
          formData={formData}
          search={search}
          setSearch={setSearch}
          handleEmployeeToggle={handleEmployeeToggle}
        />

        <DepartmentFormActions
          resetForm={resetForm}
          isPending={isPending}
          isEditMode={isEditMode}
        />
      </form>
    </section>
  );
};

export default CreateDepartment;
