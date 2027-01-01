import AddEmployeeHeader from "../components/addEmployee/AddEmployeeHeader";
import PersonalInfoForm from "../components/addEmployee/PersonalInfoForm";
import EmploymentDetailsForm from "../components/addEmployee/EmploymentDetailsForm";
import FormActions from "../components/addEmployee/FormActions";
import useAddEmployeeForm from "../../hooks/useAddEmployeeForm";
import ErrorState from "../../../../../shared/ui/components/error-handling/ErrorState";

const AddEmployee = () => {
  const {
    register,
    errors,
    onSubmit,
    handleCancel,
    postPending,
    departmentsData,
    hasDepartmentsData,
    departmentsFetching,
    departmentsError,
    refetchDepartments,
  } = useAddEmployeeForm();

  if (departmentsError && !hasDepartmentsData) {
    return (
      <ErrorState
        error={departmentsError}
        onRetry={refetchDepartments}
        isRetrying={departmentsFetching}
      />
    );
  }

  return (
    <div className="w-full space-y-4 sm:space-y-5.5">
      <AddEmployeeHeader />

      <form onSubmit={onSubmit} className="space-y-5">
        <PersonalInfoForm register={register} errors={errors} />

        <EmploymentDetailsForm
          register={register}
          errors={errors}
          departments={departmentsData}
          departmentsLoading={!hasDepartmentsData}
        />

        <FormActions onCancel={handleCancel} postPending={postPending} />
      </form>
    </div>
  );
};

export default AddEmployee;
