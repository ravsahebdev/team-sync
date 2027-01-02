import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { toast } from "react-toastify";

import useAllEmployees from "../../employees/hooks/useAllEmployees";
import useCreateDepartment from "./useCreateDepartment";
import useUpdateDepartment from "./useUpdateDepartment";
import {
  buildDepartmentPayload,
  mapDepartmentToFormData,
} from "../utils/departmentForm";
import { normalizeDepartmentError } from "../utils/departmentError";

const useDepartmentForm = () => {
  const location = useLocation();
  const navigate = useNavigate();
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
  const handleEmployeeToggle = useCallback((employeeId) => {
    setFormData((prev) => ({
      ...prev,
      employees: prev.employees.includes(employeeId)
        ? prev.employees.filter((id) => id !== employeeId)
        : [...prev.employees, employeeId],
    }));
  }, []);

  // Reset form (restores original snapshot in Edit mode, blank values in Create mode)
  const resetForm = useCallback(() => {
    if (isMutating) return;

    setFormData(mapDepartmentToFormData(departmentToEdit));
    setSearch("");
    setShowErrorModal(false);
    setMutationError(null);
    resetCreateDepartment();
    resetUpdateDepartment();
  }, [
    isMutating,
    departmentToEdit,
    resetCreateDepartment,
    resetUpdateDepartment,
  ]);

  // Create department and update department API call
  const submitDepartment = useCallback(() => {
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
            setFormData(mapDepartmentToFormData(null));
            setSearch("");
            navigate("/home/department", { replace: true, state: null });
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
  }, [
    isMutating,
    formData,
    isEditMode,
    editDepartmentId,
    updateDepartment,
    createDepartment,
    navigate,
  ]);

  // Submit department
  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      if (isMutating) return;

      if (!formData.name.trim()) {
        toast.error("Please enter department name");
        return;
      }

      setMutationError(null);
      submitDepartment();
    },
    [isMutating, formData.name, submitDepartment],
  );

  // Retry department mutation (only when error is classified as retryable)
  const handleRetry = useCallback(() => {
    if (isMutating || !activeError?.canRetry) return;
    submitDepartment();
  }, [isMutating, activeError?.canRetry, submitDepartment]);

  // Close error modal
  const handleCloseModal = useCallback(() => {
    if (isMutating) return;
    setShowErrorModal(false);
  }, [isMutating]);

  return {
    formData,
    setFormData,
    search,
    setSearch,
    employees,
    filteredEmployees,
    employeesState,
    selectedManager,
    isEditMode,
    isMutating,
    showErrorModal,
    activeError,
    handleEmployeeToggle,
    resetForm,
    handleSubmit,
    handleRetry,
    handleCloseModal,
  };
};

export default useDepartmentForm;
