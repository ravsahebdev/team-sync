import useEmployeeList from "../../../employees/hooks/useEmployeeList";
import { useCreateDepartment } from "../../hooks/useCreateDepartment";

import CreateDepartment from "../components/department/CreateDepartment";
import DepartmentHeader from "../components/department/DepartmentHeader";
import DepartmentPreview from "../components/department/DepartmentPreview";
import DepartmentStats from "../components/department/DepartmentStats";
import DepartmentErrorModal from "../components/department/modals/DepartmentErrorModal";
import SetupChecklist from "../components/department/SetupChecklist";

import { useMemo, useState } from "react";
import { toast } from "react-toastify";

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

  const { data: employeeData, isPending: employeesPending } = useEmployeeList();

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

  // Create department API call
  const submitDepartment = () => {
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

  return (
    <main className="space-y-7 pb-8">
      <DepartmentHeader />

      <DepartmentStats />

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
            isPending={isPending || employeesPending}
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
          isPending={isPending}
        />
      )}
    </main>
  );
};

export default Department;
