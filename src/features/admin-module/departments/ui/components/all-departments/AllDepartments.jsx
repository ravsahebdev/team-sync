import { useMemo, useState } from "react";

import AllDepartmentsHeader from "./AllDepartmentsHeader"; 
import DepartmentToolbar from "./DepartmentToolbar";
import DepartmentGrid from "./DepartmentGrid";
import DepartmentEmptyState from "./DepartmentEmptyState";
import DepartmentStats from "../department/DepartmentStats";

const AllDepartments = ({
  departments = [],
  isPending = false,
  error,
  refetch,
  onView,
  onEdit,
  onDelete,
}) => {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");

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

  if (error) {
    return (
      <main className="space-y-6">
        <AllDepartmentsHeader />

        <div className="rounded-xl border border-(--border-color) bg-(--bg-surface) p-8 text-center">
          <h2 className="font-semibold text-(--text-primary)">
            Failed to load departments
          </h2>

          <p className="mt-2 text-sm text-(--text-secondary)">
            Something went wrong while fetching department data.
          </p>

          <button
            type="button"
            onClick={refetch}
            className="mt-4 rounded-lg bg-(--primary-button-bg) px-4 py-2 text-sm font-medium text-white"
          >
            Try Again
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="space-y-6 pb-8">
      <AllDepartmentsHeader />

      <DepartmentStats departments={departments} />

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
              {filteredDepartments.length}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-(--text-primary)">
              {departments.length}
            </span>{" "}
            departments
          </span>
        </div>

        <DepartmentToolbar
          search={search}
          setSearch={setSearch}
          sort={sort}
          setSort={setSort}
        />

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
          <DepartmentGrid
            departments={filteredDepartments}
            onView={onView}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ) : (
          <DepartmentEmptyState isSearching={search.trim().length > 0} />
        )}
      </section>
    </main>
  );
};

export default AllDepartments;























