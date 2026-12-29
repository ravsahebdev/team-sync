import useDepartmentForm from "../../hooks/useDepartmentForm";

import CreateDepartment from "../components/department/CreateDepartment";
import DepartmentHeader from "../components/department/DepartmentHeader";
import DepartmentPreview from "../components/department/DepartmentPreview";
import DepartmentErrorModal from "../components/department/modals/DepartmentErrorModal";
import SetupChecklist from "../components/department/SetupChecklist";

const Department = () => {
  const {
    formData,
    setFormData,
    search,
    setSearch,
    employees,
    filteredEmployees,
    employeesState,
    selectedManager,
    isEditMode,
    isMutating,
    showErrorModal,
    activeError,
    handleEmployeeToggle,
    resetForm,
    handleSubmit,
    handleRetry,
    handleCloseModal,
  } = useDepartmentForm();

  return (
    <main className="space-y-4 sm:space-y-5.5 pb-8">
      <DepartmentHeader />

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        {/* Left Side - Create Department Form */}
        <div className="min-w-0">
          <CreateDepartment
            formData={formData}
            setFormData={setFormData}
            employees={employees}
            filteredEmployees={filteredEmployees}
            employeesState={employeesState}
            selectedManager={selectedManager}
            search={search}
            setSearch={setSearch}
            handleEmployeeToggle={handleEmployeeToggle}
            resetForm={resetForm}
            handleSubmit={handleSubmit}
            isPending={isMutating}
            isEditMode={isEditMode}
          />
        </div>

        {/* Right Side - Preview & Checklist */}
        <aside className="space-y-6 xl:sticky xl:top-6">
          <DepartmentPreview
            formData={formData}
            selectedManager={selectedManager}
          />

          <SetupChecklist
            formData={formData}
            selectedManager={selectedManager}
          />
        </aside>
      </div>

      {/* Department Creation Error Modal */}
      {showErrorModal && (
        <DepartmentErrorModal
          onClose={handleCloseModal}
          onRetry={handleRetry}
          isPending={isMutating}
          isEditMode={isEditMode}
          error={activeError}
          canRetry={Boolean(activeError?.canRetry)}
        />
      )}
    </main>
  );
};

export default Department;
