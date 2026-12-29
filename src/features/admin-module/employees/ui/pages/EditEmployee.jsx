import { useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";

import { getEmployeeById } from "../../api/getEmployeeById";
import { updateEmployee } from "../../api/updateEmployee";

import AddEmployeeHeader from "../components/addEmployee/AddEmployeeHeader";
import PersonalInfoForm from "../components/addEmployee/PersonalInfoForm";
import EmploymentDetailsForm from "../components/addEmployee/EmploymentDetailsForm";
import FormActions from "../components/addEmployee/FormActions";

import useDepartments from "../../../departments/hooks/useDepartments";
import ErrorState from "../../../../../shared/ui/components/error-handling/ErrorState";

const EditEmployee = () => {
  const { empId } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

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
    formState: { errors },
  } = useForm();

  // Fetch employee by ID
  const {
    data,
    error: employeeError,
    refetch: refetchEmployee,
  } = useQuery({
    queryKey: ["employee", empId],
    queryFn: () => getEmployeeById(empId),
    enabled: !!empId,
  });

  // Populate form when employee data arrives
  useEffect(() => {
    if (data) {
      reset(data);
    }
  }, [data, reset]);

  // Update employee mutation
  const updateMutation = useMutation({
    mutationFn: updateEmployee,

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employees"] });
      queryClient.invalidateQueries({ queryKey: ["all-employees"] });
      queryClient.invalidateQueries({ queryKey: ["employee", empId] });
      queryClient.invalidateQueries({ queryKey: ["total-employees"] });
      queryClient.invalidateQueries({ queryKey: ["active-employees"] });
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      queryClient.invalidateQueries({ queryKey: ["kanban-data"] });
      queryClient.invalidateQueries({ queryKey: ["dashboardData"] });

      toast.success("Employee updated successfully!");
      navigate("/home/employee");
    },

    onError: () => {
      toast.error("Failed to update employee!");
    },
  });

  const onSubmit = (formData) => {
    const { name, email, department, role, status } = formData;

    const updatedData = {
      name,
      email,
      department,
      role,
      status,
    };

    updateMutation.mutate({
      empId,
      data: updatedData,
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

  if (employeeError) {
    return <ErrorState error={employeeError} onRetry={refetchEmployee} />;
  }

  return (
    <div className="w-full space-y-4 sm:space-y-5.5">
      <AddEmployeeHeader isEdit />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <PersonalInfoForm register={register} errors={errors} isEdit />

        <EmploymentDetailsForm
          register={register}
          errors={errors}
          departments={departmentsData}
          isEdit
        />

        <FormActions
          onCancel={() => navigate("/home/employee")}
          postPending={updateMutation.isPending}
          isEdit
        />
      </form>
    </div>
  );
};

export default EditEmployee;
