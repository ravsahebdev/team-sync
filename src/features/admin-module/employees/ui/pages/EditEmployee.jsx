import { useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";

import { getEmployeeById } from "../../api/getEmployeeById";
import useUpdateEmployee from "../../hooks/useUpdateEmployee";
import { getEmployeeErrorInfo } from "../../utils/employeeError";
import { EMPLOYEE_STATUS } from "../../constants/employeeOptions";
import { EMPLOYEE_ROUTES } from "../../constants/employeeRoutes";

import AddEmployeeHeader from "../components/addEmployee/AddEmployeeHeader";
import PersonalInfoForm from "../components/addEmployee/PersonalInfoForm";
import EmploymentDetailsForm from "../components/addEmployee/EmploymentDetailsForm";
import FormActions from "../components/addEmployee/FormActions";
import EmployeeFormSkeleton from "../components/skeleton/EmployeeFormSkeleton";

import useDepartments from "../../../departments/hooks/useDepartments";
import ErrorState from "../../../../../shared/ui/components/error-handling/ErrorState";

const EditEmployee = () => {
  const { empId } = useParams();
  const navigate = useNavigate();
  const currentUserId = useSelector(
    (state) => state.auth.employee?._id ?? state.auth.employee?.id,
  );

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
    formState: { errors, isDirty },
  } = useForm();

  const loadedEmpIdRef = useRef(null);
  const isDirtyRef = useRef(false);

  useEffect(() => {
    isDirtyRef.current = isDirty;
  }, [isDirty]);

  // Fetch employee by ID
  const {
    data,
    isPending: employeePending,
    isFetching: employeeFetching,
    error: employeeError,
    refetch: refetchEmployee,
  } = useQuery({
    queryKey: ["employee", empId],
    queryFn: () => getEmployeeById(empId),
    enabled: !!empId,
  });

  // Populate form when employee data arrives
  useEffect(() => {
    if (!data) return;
    const isSameEmployee = loadedEmpIdRef.current === empId;
    if (isSameEmployee && isDirtyRef.current) return;
    reset({
      name: data.name ?? "",
      email: data.email ?? "",
      department: data.department ?? "",
      role: data.role ?? "",
      status: data.status ?? "",
    });
    loadedEmpIdRef.current = empId;
  }, [data, empId, reset]);

  // Update employee mutation
  const updateMutation = useUpdateEmployee();

  const onSubmit = (formData) => {
    const isEditingSelf =
      Boolean(currentUserId) && String(currentUserId) === String(empId);
    if (isEditingSelf && formData.status === EMPLOYEE_STATUS.INACTIVE) {
      setError("status", {
        type: "validate",
        message: "You cannot deactivate your own account.",
      });
      return;
    }

    const { name, email, department, role, status } = formData;

    const updatedData = {
      name,
      email,
      department,
      role,
      status,
    };

    updateMutation.mutate(
      {
        empId,
        data: updatedData,
      },
      {
        onSuccess: () => navigate(EMPLOYEE_ROUTES.LIST),
        onError: (error) => {
          const { message } = getEmployeeErrorInfo(
            error,
            "Failed to update employee!",
          );
          if (/email/i.test(message)) {
            setError("email", { type: "server", message });
          }
          toast.error(message);
        },
      },
    );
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

  if (employeeError && !data) {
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
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <PersonalInfoForm register={register} errors={errors} isEdit />

          <EmploymentDetailsForm
            register={register}
            errors={errors}
            departments={departmentsData}
            departmentsLoading={!hasDepartmentsData}
          />

          <FormActions
            onCancel={() => navigate(EMPLOYEE_ROUTES.LIST)}
            postPending={updateMutation.isPending}
            isEdit
          />
        </form>
      )}
    </div>
  );
};

export default EditEmployee;
