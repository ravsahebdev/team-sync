import AddEmployeeHeader from "../components/addEmployee/AddEmployeeHeader";
import PersonalInfoForm from "../components/addEmployee/PersonalInfoForm";
import EmploymentDetailsForm from "../components/addEmployee/EmploymentDetailsForm";
import FormActions from "../components/addEmployee/FormActions";
import EmployeeFormSkeleton from "../components/skeleton/EmployeeFormSkeleton";
import useEmployeeForm from "../../hooks/useEmployeeForm";
import ErrorState from "../../../../../shared/ui/components/error-handling/ErrorState";

const EmployeeForm = () => {
  const {
    isEdit,
    register,
    errors,
    onSubmit,
    handleCancel,
    isSubmitting,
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
  } = useEmployeeForm();

  if (departmentsError && !hasDepartmentsData) {
    return (
      <ErrorState
        error={departmentsError}
        onRetry={refetchDepartments}
        isRetrying={departmentsFetching}
      />
    );
  }

  if (isEdit && employeeError && !employeeData) {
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
      <AddEmployeeHeader isEdit={isEdit} />

      {isEdit && employeePending ? (
        <EmployeeFormSkeleton />
      ) : (
        <form onSubmit={onSubmit} className="space-y-5">
          <PersonalInfoForm
            register={register}
            errors={errors}
            isEdit={isEdit}
          />

          <EmploymentDetailsForm
            register={register}
            errors={errors}
            departments={departmentsData}
            departmentsLoading={!hasDepartmentsData}
          />

          <FormActions
            onCancel={handleCancel}
            postPending={isSubmitting}
            isEdit={isEdit}
          />
        </form>
      )}
    </div>
  );
};

export default EmployeeForm;
