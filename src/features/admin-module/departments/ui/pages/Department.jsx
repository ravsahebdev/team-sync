import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router";
import { toast } from "react-toastify";

import useAllEmployees from "../../../employees/hooks/useAllEmployees";
import useCreateDepartment from "../../hooks/useCreateDepartment";
import useUpdateDepartment from "../../hooks/useUpdateDepartment";
import {
  buildDepartmentPayload,
  mapDepartmentToFormData,
} from "../../utils/departmentForm";
import { normalizeDepartmentError } from "../../utils/departmentError";

import CreateDepartment from "../components/department/CreateDepartment";
import DepartmentHeader from "../components/department/DepartmentHeader";
import DepartmentPreview from "../components/department/DepartmentPreview";
import DepartmentErrorModal from "../components/department/modals/DepartmentErrorModal";
import SetupChecklist from "../components/department/SetupChecklist";

const Department = () => {
  const location = useLocation();
  const departmentToEdit = location.state?.department ?? null;
  const editDepartmentId = departmentToEdit?._id ?? null;
  const isEditMode = Boolean(editDepartmentId);

  const [formData, setFormData] = useState(() =>
    mapDepartmentToFormData(departmentToEdit),
  );
  const [search, setSearch] = useState("");
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [mutationError, setMutationError] = useState(null);

  const {
    data: employeeData,
    isPending: isEmployeesPending,
    isFetching: isEmployeesFetching,
    error: employeesError,
    refetch: refetchEmployees,
  } = useAllEmployees();

  const {
    updateDepartment,
    isPending: isUpdating,
    errorInfo: updateErrorInfo,
    reset: resetUpdateDepartment,
  } = useUpdateDepartment();

  const {
    createDepartment,
    isPending: isCreating,
    errorInfo: createErrorInfo,
    reset: resetCreateDepartment,
  } = useCreateDepartment();

  const isMutating = isCreating || isUpdating;

  const prevDepartmentRef = useRef(departmentToEdit);
  const activeDepartmentIdRef = useRef(editDepartmentId);
  activeDepartmentIdRef.current = editDepartmentId;

  useEffect(() => {
    if (prevDepartmentRef.current === departmentToEdit) return;
    prevDepartmentRef.current = departmentToEdit;

    setFormData(mapDepartmentToFormData(departmentToEdit));
    setSearch("");
    setShowErrorModal(false);
    setMutationError(null);
    resetCreateDepartment();
    resetUpdateDepartment();
  }, [departmentToEdit, resetCreateDepartment, resetUpdateDepartment]);

  const hasEmployeeList = Array.isArray(employeeData?.employees);

  // Employee list from actual useAllEmployees response shape ({ employees, pagination })
  const employees = useMemo(
    () => (hasEmployeeList ? employeeData.employees : []),
    [hasEmployeeList, employeeData],
  );

  const isEmployeesInitialLoading = isEmployeesPending && !hasEmployeeList;
  const isEmployeesBackgroundRefetching =
    isEmployeesFetching && !isEmployeesPending;
  const isEmployeesFetchError = Boolean(employeesError) && !hasEmployeeList;
  const isEmployeesRefetchError = Boolean(employeesError) && hasEmployeeList;
  const isEmployeesEmpty =
    !isEmployeesPending &&
    !employeesError &&
    hasEmployeeList &&
    employees.length === 0;

  const employeesStatus = isEmployeesInitialLoading
    ? "loading"
    : isEmployeesFetchError
      ? "error"
      : isEmployeesEmpty
        ? "empty"
        : hasEmployeeList && employees.length > 0
          ? "success"
          : employeesError
            ? "error"
            : "empty";

  const employeesState = useMemo(
    () => ({
      status: employeesStatus,
      isPending: isEmployeesPending,
      isLoading: isEmployeesInitialLoading,
      isFetching: isEmployeesFetching,
      isBackgroundRefetching: isEmployeesBackgroundRefetching,
      error: employeesError,
      isError: isEmployeesFetchError,
      isRefetchError: isEmployeesRefetchError,
      isEmpty: isEmployeesEmpty,
      refetch: refetchEmployees,
    }),
    [
      employeesStatus,
      isEmployeesPending,
      isEmployeesInitialLoading,
      isEmployeesFetching,
      isEmployeesBackgroundRefetching,
      employeesError,
      isEmployeesFetchError,
      isEmployeesRefetchError,
      isEmployeesEmpty,
      refetchEmployees,
    ],
  );

  // Search employees
  const filteredEmployees = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    return employees.filter((employee) => {
      return (
        employee.name?.toLowerCase().includes(searchValue) ||
        employee.email?.toLowerCase().includes(searchValue)
      );
    });
  }, [employees, search]);

  // Selected manager (falls back to existing edit snapshot if employees are loading or failed)
  const selectedManager = useMemo(() => {
    if (!formData.manager) return null;

    const matchedEmployee = employees.find(
      (employee) => employee._id === formData.manager,
    );
    if (matchedEmployee) return matchedEmployee;

    if (
      departmentToEdit?.manager &&
      typeof departmentToEdit.manager === "object" &&
      departmentToEdit.manager._id === formData.manager
    ) {
      return departmentToEdit.manager;
    }

    return null;
  }, [employees, formData.manager, departmentToEdit]);

  const activeError =
    mutationError || (isEditMode ? updateErrorInfo : createErrorInfo);

  // Toggle employee selection
  const handleEmployeeToggle = (employeeId) => {
    setFormData((prev) => ({
      ...prev,
      employees: prev.employees.includes(employeeId)
        ? prev.employees.filter((id) => id !== employeeId)
        : [...prev.employees, employeeId],
    }));
  };

  // Reset form (restores original snapshot in Edit mode, blank values in Create mode)
  const resetForm = () => {
    if (isMutating) return;

    setFormData(mapDepartmentToFormData(departmentToEdit));
    setSearch("");
    setShowErrorModal(false);
    setMutationError(null);
    resetCreateDepartment();
    resetUpdateDepartment();
  };

  // Create department and update department API call
  const submitDepartment = () => {
    if (isMutating) return;

    const payload = buildDepartmentPayload(formData);

    if (isEditMode) {
      const targetDepartmentId = editDepartmentId;

      updateDepartment(
        {
          departmentId: targetDepartmentId,
          departmentData: payload,
        },
        {
          onSuccess: () => {
            if (activeDepartmentIdRef.current !== targetDepartmentId) return;
            setShowErrorModal(false);
            setMutationError(null);
          },
          onError: (error) => {
            if (activeDepartmentIdRef.current !== targetDepartmentId) return;
            setMutationError(
              normalizeDepartmentError(
                error,
                "Failed to update department. Please try again.",
              ),
            );
            setShowErrorModal(true);
          },
        },
      );

      return;
    }

    createDepartment(payload, {
      onSuccess: () => {
        if (activeDepartmentIdRef.current !== null) return;
        setShowErrorModal(false);
        setMutationError(null);
        setFormData(mapDepartmentToFormData(null));
        setSearch("");
      },
      onError: (error) => {
        if (activeDepartmentIdRef.current !== null) return;
        setMutationError(
          normalizeDepartmentError(
            error,
            "Failed to create department. Please try again.",
          ),
        );
        setShowErrorModal(true);
      },
    });
  };

  // Submit department
  const handleSubmit = (e) => {
    e.preventDefault();
    if (isMutating) return;

    if (!formData.name.trim()) {
      toast.error("Please enter department name");
      return;
    }

    setMutationError(null);
    submitDepartment();
  };

  // Retry department mutation (only when error is classified as retryable)
  const handleRetry = () => {
    if (isMutating || !activeError?.canRetry) return;
    submitDepartment();
  };

  // Close error modal
  const handleCloseModal = useCallback(() => {
    if (isMutating) return;
    setShowErrorModal(false);
  }, [isMutating]);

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
            employeesState={employeesState}
            selectedManager={selectedManager}
            search={search}
            setSearch={setSearch}
            handleEmployeeToggle={handleEmployeeToggle}
            resetForm={resetForm}
            handleSubmit={handleSubmit}
            isPending={isMutating}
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
          isPending={isMutating}
          isEditMode={isEditMode}
          error={activeError}
          canRetry={Boolean(activeError?.canRetry)}
        />
      )}
    </main>
  );
};

export default Department;
