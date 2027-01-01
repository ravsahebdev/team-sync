import useDepartmentList from "../../hooks/useDepartmentList";

import AllDepartmentsHeader from "../components/all-departments/AllDepartmentsHeader";
import DepartmentStats from "../components/all-departments/DepartmentStats";
import DepartmentToolbar from "../components/all-departments/DepartmentToolbar";
import DepartmentGrid from "../components/all-departments/DepartmentGrid";
import DepartmentEmptyState from "../components/all-departments/DepartmentEmptyState";

import ErrorState from "../../../../../shared/ui/components/error-handling/ErrorState";
import DeleteConfirmModal from "../../../../../shared/ui/components/modals/DeleteConfirmModal";
import AllDepartmentsSkeleton from "../components/departmentSkeleton/AllDepartmentsSkeleton";
import DepartmentDetailsModal from "../components/all-departments/departmentModal/DepartmentDetailsModal";

const AllDepartments = () => {
  const {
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
  } = useDepartmentList();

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

      {/* Delete Department Confirmation Modal */}
      {departmentToDelete && (
        <DeleteConfirmModal
          title="Delete Department"
          itemName={departmentToDelete.name}
          isDeleting={isDeleting}
          onClose={handleCloseDeleteModal}
          onConfirm={handleConfirmDelete}
        />
      )}
    </main>
  );
};

export default AllDepartments;
