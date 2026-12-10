import { useMemo, useState } from "react";
import { toast } from "react-toastify";

import { useDepartment } from "../../hooks/useDepartment";

import AllDepartmentsHeader from "../components/all-departments/AllDepartmentsHeader";
import DepartmentStats from "../components/department/DepartmentStats";
import DepartmentToolbar from "../components/all-departments/DepartmentToolbar";
import DepartmentGrid from "../components/all-departments/DepartmentGrid";
import DepartmentEmptyState from "../components/all-departments/DepartmentEmptyState";

import ErrorState from "../../../../../shared/ui/components/ErrorState";

const AllDepartments = () => {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");

  const { data, isPending, error, refetch } = useDepartment();

  // Normalize department response
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const departments = Array.isArray(data)
    ? data
    : Array.isArray(data?.data)
      ? data.data
      : [];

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

  // View department
  const handleView = (department) => {
    toast.info(`Viewing ${department.name}`);
    // Department details page baad mein connect karenge.
  };

  // Edit department
  const handleEdit = (department) => {
    toast.info(`Edit ${department.name} - Coming soon`);
    // Edit functionality baad mein connect karenge.
  };

  // Delete department
  const handleDelete = (department) => {
    toast.info(`Delete ${department.name} - Coming soon`);
    // Delete API baad mein connect karenge.
  };

  if (error) {
    return (
      <main className="space-y-6 pb-8">
        <AllDepartmentsHeader />
        <ErrorState error={error} onRetry={refetch} />
      </main>
    );
  }

  return (
    <main className="space-y-6 pb-8">
      {/* Page Header */}
      <AllDepartmentsHeader />

      {/* Department Statistics */}
      <DepartmentStats departments={departments} />

      {/* Department Directory */}
      <section className="space-y-5">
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
              {isPending ? "—" : filteredDepartments.length}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-(--text-primary)">
              {isPending ? "—" : departments.length}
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

        {/* Loading */}
        {isPending ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 2xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="h-64 animate-pulse rounded-xl border border-(--border-color) bg-(--skeleton-bg)"
              />
            ))}
          </div>
        ) : filteredDepartments.length > 0 ? (
          /* Department Cards */
          <DepartmentGrid
            departments={filteredDepartments}
            onView={handleView}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ) : (
          /* Empty State */
          <DepartmentEmptyState isSearching={search.trim().length > 0} />
        )}
      </section>
    </main>
  );
};

export default AllDepartments;
