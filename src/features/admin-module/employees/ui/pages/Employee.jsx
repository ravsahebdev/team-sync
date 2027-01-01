import useEmployeeList from "../../hooks/useEmployeeList";
import useEmployeeStats from "../../hooks/useEmployeeStats";
import useDeleteEmployee from "../../hooks/useDeleteEmployee";
import useEmployeeExport from "../../hooks/useEmployeeExport";
import useDepartments from "../../../departments/hooks/useDepartments";

import EmployeeToolbar from "../components/employeeFilters/EmployeeToolbar";
import Pagination from "../../../../../shared/ui/components/pagination/Pagination";
import EmployeeTable from "../components/employeeTable/EmployeeTable";
import EmployeeTopSection from "../components/employeeTopSection/EmployeeTopSection";
import ErrorState from "../../../../../shared/ui/components/error-handling/ErrorState";
import EmployeeSkeleton from "../components/skeleton/EmployeeSkeleton";

const Employee = () => {
  // Employee List
  const {
    data,
    isPending,
    isFetching,
    error,
    refetch,
    handlePageChange,
    search,
    setSearch,
    normalizedSearch,
    role,
    setRole,
    department,
    setDepartment,
    status,
    setStatus,
  } = useEmployeeList();

  // Employee Stats
  const {
    totalEmployees,
    activeEmployees,
    inActiveEmployees,
    isStatsPending,
    isStatsFetching,
    statsError,
    refetchStats,
  } = useEmployeeStats();

  // Departments
  const {
    data: departmentsData,
    isPending: departmentsPending,
    isFetching: departmentsFetching,
    error: departmentsError,
    refetch: refetchDepartments,
  } = useDepartments();

  const hasDepartmentsData = Array.isArray(departmentsData);
  const statsPending = isStatsPending || departmentsPending;

  // Employee Mutations
  const deleteEmployeeMutation = useDeleteEmployee();
  const { handleExport, exportPending } = useEmployeeExport();

  const hasStatsData =
    typeof totalEmployees === "number" && typeof activeEmployees === "number";
  const isRefreshing = isFetching && !isPending;

  if (departmentsError && !hasDepartmentsData) {
    return (
      <ErrorState
        error={departmentsError}
        onRetry={refetchDepartments}
        isRetrying={departmentsFetching}
      />
    );
  }

  if (statsError && !hasStatsData) {
    return (
      <ErrorState
        error={statsError}
        onRetry={refetchStats}
        isRetrying={isStatsFetching}
      />
    );
  }

  if (isPending || statsPending) {
    return <EmployeeSkeleton />;
  }

  return (
    <div className="flex flex-col gap-4 sm:gap-5.5">
      <EmployeeTopSection
        totalEmployees={totalEmployees}
        activeEmployees={activeEmployees}
        inActiveEmployees={inActiveEmployees}
        getDepartmentsData={departmentsData}
      />

      <div className="overflow-hidden rounded-md border border-(--table-border)">
        <EmployeeToolbar
          search={search}
          setSearch={setSearch}
          role={role}
          setRole={setRole}
          department={department}
          setDepartment={setDepartment}
          status={status}
          setStatus={setStatus}
          getDepartmentsData={departmentsData}
          handleExport={() =>
            handleExport({
              search: normalizedSearch,
              role,
              department,
              status,
              total: data?.pagination?.total ?? 0,
            })
          }
          exportPending={exportPending}
        />

        {error && !data ? (
          <ErrorState
            error={error}
            onRetry={refetch}
            isRetrying={isFetching}
          />
        ) : (
          <>
            <EmployeeTable
              employees={data?.employees}
              deleteEmployeeMutation={deleteEmployeeMutation}
              isRefreshing={isRefreshing}
            />

            <Pagination
              pagination={data?.pagination}
              handlePageChange={handlePageChange}
              itemLabel="employees"
            />
          </>
        )}
      </div>
    </div>
  );
};

export default Employee;
