import AddEmployeeHeader from "../components/addEmployee/AddEmployeeHeader";
import PersonalInfoForm from "../components/addEmployee/PersonalInfoForm";
import EmploymentDetailsForm from "../components/addEmployee/EmploymentDetailsForm";
import FormActions from "../components/addEmployee/FormActions";
import EmployeeFormSkeleton from "../components/skeleton/EmployeeFormSkeleton";
import useEditEmployeeForm from "../../hooks/useEditEmployeeForm";
import ErrorState from "../../../../../shared/ui/components/error-handling/ErrorState";

const EditEmployee = () => {
  const {
    register,
    errors,
    onSubmit,
    handleCancel,
    isUpdating,
    employeeData,
    employeePending,
    employeeFetching,
    employeeError,
    refetchEmployee,
    departmentsData,
    hasDepartmentsData,
    departmentsFetching,
    departmentsError,
    refetchDepartments,
  } = useEditEmployeeForm();

  if (departmentsError && !hasDepartmentsData) {
    return (
      <ErrorState
        error={departmentsError}
        onRetry={refetchDepartments}
        isRetrying={departmentsFetching}
      />
    );
  }

  if (employeeError && !employeeData) {
    return (
      <ErrorState
        error={employeeError}
        onRetry={refetchEmployee}
        isRetrying={employeeFetching}
      />
    );
  }

  return (
    <div className="w-full space-y-4 sm:space-y-5.5">
      <AddEmployeeHeader isEdit />

      {employeePending ? (
        <EmployeeFormSkeleton />
      ) : (
        <form onSubmit={onSubmit} className="space-y-5">
          <PersonalInfoForm register={register} errors={errors} isEdit />

          <EmploymentDetailsForm
            register={register}
            errors={errors}
            departments={departmentsData}
            departmentsLoading={!hasDepartmentsData}
          />

          <FormActions
            onCancel={handleCancel}
            postPending={isUpdating}
            isEdit
          />
        </form>
      )}
    </div>
  );
};

export default EditEmployee;
