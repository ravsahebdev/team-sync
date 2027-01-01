import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

import AddEmployeeHeader from "../components/addEmployee/AddEmployeeHeader";
import PersonalInfoForm from "../components/addEmployee/PersonalInfoForm";
import EmploymentDetailsForm from "../components/addEmployee/EmploymentDetailsForm";
import FormActions from "../components/addEmployee/FormActions";
import useCreateEmployee from "../../hooks/useCreateEmployee";
import { getEmployeeErrorInfo } from "../../utils/employeeError";
import { EMPLOYEE_STATUS } from "../../constants/employeeOptions";
import { EMPLOYEE_ROUTES } from "../../constants/employeeRoutes";
import useDepartments from "../../../departments/hooks/useDepartments";
import ErrorState from "../../../../../shared/ui/components/error-handling/ErrorState";

const AddEmployee = () => {
  const navigation = useNavigate();

  const { mutate, postPending } = useCreateEmployee();
  const {
    data: departmentsData,
    isFetching: departmentsFetching,
    error: departmentsError,
    refetch: refetchDepartments,
  } = useDepartments();

  const hasDepartmentsData = Array.isArray(departmentsData);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      department: "",
      role: "",
      status: EMPLOYEE_STATUS.ACTIVE,
    },
  });

  const onSubmit = (data) => {
    mutate(data, {
      onSuccess: () => {
        reset();
        toast.success("Employee created successfully!");
        navigation(EMPLOYEE_ROUTES.LIST);
      },

      onError: (error) => {
        const { message } = getEmployeeErrorInfo(
          error,
          "Failed to create employee!",
        );
        if (/email/i.test(message)) {
          setError("email", { type: "server", message });
        }
        toast.error(message);
      },
    });
  };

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

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <PersonalInfoForm register={register} errors={errors} />

        <EmploymentDetailsForm
          register={register}
          errors={errors}
          departments={departmentsData}
          departmentsLoading={!hasDepartmentsData}
        />

        <FormActions
          onCancel={() => navigation(EMPLOYEE_ROUTES.LIST)}
          postPending={postPending}
        />
      </form>
    </div>
  );
};

export default AddEmployee;
