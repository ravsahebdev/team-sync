import { useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

import useCreateEmployee from "./useCreateEmployee";
import useEmployeeById from "./useEmployeeById";
import useUpdateEmployee from "./useUpdateEmployee";
import useDepartments from "../../departments/hooks/useDepartments";
import { getEmployeeErrorInfo } from "../utils/employeeError";
import { EMPLOYEE_STATUS } from "../constants/employeeOptions";
import { EMPLOYEE_ROUTES } from "../constants/employeeRoutes";

const INITIAL_FORM_VALUES = {
  name: "",
  email: "",
  password: "",
  department: "",
  role: "",
  status: EMPLOYEE_STATUS.ACTIVE,
};

const useEmployeeForm = () => {
  const { empId } = useParams();
  const isEdit = Boolean(empId);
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
  } = useForm({
    defaultValues: INITIAL_FORM_VALUES,
  });

  const loadedEmpIdRef = useRef(null);
  const prevIsEditRef = useRef(isEdit);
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

  // Sync form state across Add/Edit mode switches and employee data refetches
  useEffect(() => {
    if (!isEdit) {
      if (loadedEmpIdRef.current !== null || prevIsEditRef.current) {
        reset(INITIAL_FORM_VALUES);
        loadedEmpIdRef.current = null;
      }
      prevIsEditRef.current = false;
      return;
    }

    prevIsEditRef.current = true;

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
  }, [isEdit, employeeData, empId, reset]);

  const { mutate: createEmployee, postPending } = useCreateEmployee();
  const updateMutation = useUpdateEmployee();

  const handleServerError = (error, fallbackMessage) => {
    const { message } = getEmployeeErrorInfo(error, fallbackMessage);
    if (/email/i.test(message)) {
      setError("email", { type: "server", message });
    }
    toast.error(message);
  };

  const handleFormSubmit = (formData) => {
    if (isEdit) {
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
          onError: (error) =>
            handleServerError(error, "Failed to update employee!"),
        },
      );
      return;
    }

    createEmployee(formData, {
      onSuccess: () => {
        reset(INITIAL_FORM_VALUES);
        toast.success("Employee created successfully!");
        navigate(EMPLOYEE_ROUTES.LIST);
      },
      onError: (error) =>
        handleServerError(error, "Failed to create employee!"),
    });
  };

  const handleCancel = () => navigate(EMPLOYEE_ROUTES.LIST);

  return {
    isEdit,
    register,
    errors,
    onSubmit: handleSubmit(handleFormSubmit),
    handleCancel,
    isSubmitting: isEdit ? updateMutation.isPending : postPending,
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

export default useEmployeeForm;
