import useAllEmployees from "../../../employees/hooks/useAllEmployees";
import { useCreateDepartment } from "../../hooks/useCreateDepartment";
import { useLocation } from "react-router";

import CreateDepartment from "../components/department/CreateDepartment";
import DepartmentHeader from "../components/department/DepartmentHeader";
import DepartmentPreview from "../components/department/DepartmentPreview";
import DepartmentErrorModal from "../components/department/modals/DepartmentErrorModal";
import SetupChecklist from "../components/department/SetupChecklist";

import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import DepartmentSkeleton from "../components/departmentSkeleton/DepartmentSkeleton";
import useUpdateDepartment from "../../hooks/useUpdateDepartment";

const initialFormData = {
  name: "",
  description: "",
  manager: "",
  employees: [],
};

const Department = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [search, setSearch] = useState("");
  const [showErrorModal, setShowErrorModal] = useState(false);

  const location = useLocation();
  const departmentToEdit = location.state?.department;

  useEffect(() => {
    if (!departmentToEdit) return;

    setFormData({
      name: departmentToEdit.name || "",
      description: departmentToEdit.description || "",
      manager: departmentToEdit.manager?._id || "",
      employees:
        departmentToEdit.employees?.map((employee) => employee._id) || [],
    });
  }, [departmentToEdit]);

  const isEditMode = Boolean(departmentToEdit);

  const { data: employeeData, isPending: employeesPending } = useAllEmployees();
  const { updateDepartment, isPending: isUpdating } = useUpdateDepartment();

  const { createDepartment, isPending } = useCreateDepartment();

  // Employee list
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const employees = Array.isArray(employeeData)
    ? employeeData
    : employeeData?.employees || employeeData?.data || [];

  // Search employees
  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const searchValue = search.toLowerCase();

      return (
        employee.name?.toLowerCase().includes(searchValue) ||
        employee.email?.toLowerCase().includes(searchValue)
      );
    });
  }, [employees, search]);

  // Selected manager
  const selectedManager = employees.find(
    (employee) => employee._id === formData.manager,
  );

  // Toggle employee selection
  const handleEmployeeToggle = (employeeId) => {
    setFormData((prev) => ({
      ...prev,
      employees: prev.employees.includes(employeeId)
        ? prev.employees.filter((id) => id !== employeeId)
        : [...prev.employees, employeeId],
    }));
  };

  // Reset form
  const resetForm = () => {
    setFormData(initialFormData);
    setSearch("");
  };

  // Submit department
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      toast.error("Please enter department name");
      return;
    }

    submitDepartment();
  };

  // Create department and update department API call
  const submitDepartment = () => {
    if (isEditMode) {
      updateDepartment(
        {
          departmentId: departmentToEdit._id,
          departmentData: formData,
        },
        {
          onSuccess: () => {
            toast.success("Department updated successfully");
            setShowErrorModal(false);
          },
          onError: () => {
            setShowErrorModal(true);
          },
        },
      );

      return;
    }

    createDepartment(formData, {
      onSuccess: () => {
        setShowErrorModal(false);
        toast.success("Department created successfully");
        resetForm();
      },
      onError: () => {
        setShowErrorModal(true);
      },
    });
  };

  // Retry department creation
  const handleRetry = () => {
    submitDepartment();
  };

  // Close error modal
  const handleCloseModal = () => {
    if (isPending) return;
    setShowErrorModal(false);
  };

  if (employeesPending) {
    return <DepartmentSkeleton />;
  }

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
            selectedManager={selectedManager}
            search={search}
            setSearch={setSearch}
            handleEmployeeToggle={handleEmployeeToggle}
            resetForm={resetForm}
            handleSubmit={handleSubmit}
            isPending={isPending || isUpdating || employeesPending}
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
          isPending={isPending || isUpdating}
          isEditMode={isEditMode}
        />
      )}
    </main>
  );
};

export default Department;
