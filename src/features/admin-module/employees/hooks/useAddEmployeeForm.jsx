import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

import useCreateEmployee from "./useCreateEmployee";
import useDepartments from "../../departments/hooks/useDepartments";
import { getEmployeeErrorInfo } from "../utils/employeeError";
import { EMPLOYEE_STATUS } from "../constants/employeeOptions";
import { EMPLOYEE_ROUTES } from "../constants/employeeRoutes";

const useAddEmployeeForm = () => {
  const navigate = useNavigate();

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

  const handleFormSubmit = (data) => {
    mutate(data, {
      onSuccess: () => {
        reset();
        toast.success("Employee created successfully!");
        navigate(EMPLOYEE_ROUTES.LIST);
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

  const handleCancel = () => navigate(EMPLOYEE_ROUTES.LIST);

  return {
    register,
    errors,
    onSubmit: handleSubmit(handleFormSubmit),
    handleCancel,
    postPending,
    departmentsData,
    hasDepartmentsData,
    departmentsFetching,
    departmentsError,
    refetchDepartments,
  };
};

export default useAddEmployeeForm;
