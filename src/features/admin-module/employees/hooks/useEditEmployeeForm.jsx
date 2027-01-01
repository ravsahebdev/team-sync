import { useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

import useEmployeeById from "./useEmployeeById";
import useUpdateEmployee from "./useUpdateEmployee";
import useDepartments from "../../departments/hooks/useDepartments";
import { getEmployeeErrorInfo } from "../utils/employeeError";
import { EMPLOYEE_STATUS } from "../constants/employeeOptions";
import { EMPLOYEE_ROUTES } from "../constants/employeeRoutes";

const useEditEmployeeForm = () => {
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

  const {
    data: employeeData,
    isPending: employeePending,
    isFetching: employeeFetching,
    error: employeeError,
    refetch: refetchEmployee,
  } = useEmployeeById(empId);

  // Populate form when employee data arrives
  useEffect(() => {
    if (!employeeData) return;
    const isSameEmployee = loadedEmpIdRef.current === empId;
    if (isSameEmployee && isDirtyRef.current) return;
    reset({
      name: employeeData.name ?? "",
      email: employeeData.email ?? "",
      department: employeeData.department ?? "",
      role: employeeData.role ?? "",
      status: employeeData.status ?? "",
    });
    loadedEmpIdRef.current = empId;
  }, [employeeData, empId, reset]);

  const updateMutation = useUpdateEmployee();

  const handleFormSubmit = (formData) => {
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

  const handleCancel = () => navigate(EMPLOYEE_ROUTES.LIST);

  return {
    register,
    errors,
    onSubmit: handleSubmit(handleFormSubmit),
    handleCancel,
    isUpdating: updateMutation.isPending,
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
  };
};

export default useEditEmployeeForm;
