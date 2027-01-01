import { useCallback, useMemo, useState } from "react";
import { useNavigate } from "react-router";

import useDepartments from "./useDepartments";
import useDeleteDepartment from "./useDeleteDepartment";

const useDepartmentList = () => {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [selectedDepartmentId, setSelectedDepartmentId] = useState(null);
  const [departmentToDelete, setDepartmentToDelete] = useState(null);
  const navigate = useNavigate();

  const {
    data: departmentsData,
    isPending,
    isFetching,
    error,
    refetch,
  } = useDepartments();

  const {
    deleteDepartment: deleteDepartmentMutation,
    isPending: isDeleting,
  } = useDeleteDepartment();

  const hasDepartmentData = Array.isArray(departmentsData);

  const departments = useMemo(
    () => (hasDepartmentData ? departmentsData : []),
    [hasDepartmentData, departmentsData],
  );

  const selectedDepartment = useMemo(
    () =>
      selectedDepartmentId
        ? departments.find(
            (department) => department._id === selectedDepartmentId,
          ) || null
        : null,
    [departments, selectedDepartmentId],
  );

  // Search and sorting
  const filteredDepartments = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    const result = departments.filter((department) => {
      return (
        department.name?.toLowerCase().includes(searchValue) ||
        department.description?.toLowerCase().includes(searchValue) ||
        department.manager?.name?.toLowerCase().includes(searchValue)
      );
    });

    switch (sort) {
      case "oldest":
        result.sort(
          (a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0),
        );
        break;

      case "name":
        result.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
        break;

      case "members":
        result.sort(
          (a, b) => (b.employees?.length || 0) - (a.employees?.length || 0),
        );
        break;

      default:
        result.sort(
          (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0),
        );
    }

    return result;
  }, [departments, search, sort]);

  // View
  const handleView = useCallback((department) => {
    setSelectedDepartmentId(department?._id ?? null);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedDepartmentId(null);
  }, []);

  // Edit
  const handleEdit = useCallback(
    (department) => {
      navigate("/home/department", {
        state: { department },
      });
    },
    [navigate],
  );

  // Delete
  const handleDelete = useCallback((department) => {
    if (!department?._id) return;
    setDepartmentToDelete(department);
  }, []);

  const handleCloseDeleteModal = useCallback(() => {
    if (isDeleting) return;
    setDepartmentToDelete(null);
  }, [isDeleting]);

  const handleConfirmDelete = useCallback(() => {
    if (!departmentToDelete?._id || isDeleting) return;

    const targetId = departmentToDelete._id;

    deleteDepartmentMutation(targetId, {
      onSuccess: () => {
        setDepartmentToDelete(null);
        setSelectedDepartmentId((prev) => (prev === targetId ? null : prev));
      },
    });
  }, [departmentToDelete, isDeleting, deleteDepartmentMutation]);

  return {
    departments,
    filteredDepartments,
    hasDepartmentData,
    isPending,
    isFetching,
    error,
    refetch,
    search,
    setSearch,
    sort,
    setSort,
    selectedDepartment,
    departmentToDelete,
    isDeleting,
    handleView,
    handleCloseModal,
    handleEdit,
    handleDelete,
    handleCloseDeleteModal,
    handleConfirmDelete,
  };
};

export default useDepartmentList;
