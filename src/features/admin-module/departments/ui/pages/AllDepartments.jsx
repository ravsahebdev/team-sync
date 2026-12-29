import { useCallback, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";

import useDepartments from "../../hooks/useDepartments";

import AllDepartmentsHeader from "../components/all-departments/AllDepartmentsHeader";
import DepartmentStats from "../components/all-departments/DepartmentStats";
import DepartmentToolbar from "../components/all-departments/DepartmentToolbar";
import DepartmentGrid from "../components/all-departments/DepartmentGrid";
import DepartmentEmptyState from "../components/all-departments/DepartmentEmptyState";

import ErrorState from "../../../../../shared/ui/components/error-handling/ErrorState";
import AllDepartmentsSkeleton from "../components/departmentSkeleton/AllDepartmentsSkeleton";
import DepartmentDetailsModal from "../components/all-departments/departmentModal/DepartmentDetailsModal";

const AllDepartments = () => {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const navigate = useNavigate();

  const {
    data: departmentsData,
    isPending,
    isFetching,
    error,
    refetch,
  } = useDepartments();

  const [selectedDepartmentId, setSelectedDepartmentId] = useState(null);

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
  const handleView = (department) => {
    setSelectedDepartmentId(department?._id ?? null);
  };

  const handleCloseModal = useCallback(() => {
    setSelectedDepartmentId(null);
  }, []);

  // Edit
  const handleEdit = (department) => {
    navigate("/home/department", {
      state: { department },
    });
  };

  // Delete (blocked: backend delete endpoint contract is not available yet)
  const handleDelete = (department) => {
    if (!department?._id) return;

    toast.info(`Delete ${department.name} - Coming soon`, {
      toastId: `delete-department-${department._id}`,
    });
  };

  // Error State (show full-page error only when no usable department data exists)
  if (error && !hasDepartmentData) {
    return (
      <main className="space-y-4 sm:space-y-5.5 pb-8">
        <AllDepartmentsHeader />
        <ErrorState error={error} onRetry={refetch} isRetrying={isFetching} />
      </main>
    );
  }

  // Loading State
  if (isPending) {
    return <AllDepartmentsSkeleton />;
  }

  return (
    <main className="space-y-4 sm:space-y-5.5 pb-8">
      {/* Page Header */}
      <AllDepartmentsHeader />

      {/* Department Statistics */}
      <DepartmentStats departments={departments} />

      {/* Department Directory */}
      <section className="space-y-4 sm:space-y-5.5">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold text-(--text-primary)">
              Department Directory
            </h2>

            <p className="mt-1 text-sm text-(--text-secondary)">
              Manage and monitor all your departments in one place.
            </p>
          </div>

          <span className="text-sm text-(--text-muted)">
            Showing{" "}
            <span className="font-semibold text-(--text-primary)">
              {filteredDepartments.length}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-(--text-primary)">
              {departments.length}
            </span>{" "}
            departments
          </span>
        </div>

        {/* Search and Sort */}
        <DepartmentToolbar
          search={search}
          setSearch={setSearch}
          sort={sort}
          setSort={setSort}
        />

        {/* Department Cards / Empty State */}
        {filteredDepartments.length > 0 ? (
          <DepartmentGrid
            departments={filteredDepartments}
            onView={handleView}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ) : (
          <DepartmentEmptyState isSearching={search.trim().length > 0} />
        )}
      </section>

      {/* Department Details Modal */}
      {selectedDepartment && (
        <DepartmentDetailsModal
          department={selectedDepartment}
          onClose={handleCloseModal}
        />
      )}
    </main>
  );
};

export default AllDepartments;
