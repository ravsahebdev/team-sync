import useEmployeeList from "../../hooks/useEmployeeList";
import useEmployeeStats from "../../hooks/useEmployeeStats";
import useEmployeeMutations from "../../hooks/useEmployeeMutations";
import useDepartments from "../../hooks/useDepartments";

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
    statsError,
    refetchStats,
  } = useEmployeeStats();

  // Departments
  const {
    getDepartmentsData,
    departmentsPending,
    departmentsError,
    refetchDepartments,
  } = useDepartments();

  const statsPending = isStatsPending || departmentsPending;

  // Employee Mutations
  const { deleteEmployeeMutation, handleExport, exportPending } =
    useEmployeeMutations();

  if (error) {
    return <ErrorState error={error} onRetry={refetch} />;
  }

  if (departmentsError) {
    return <ErrorState error={departmentsError} onRetry={refetchDepartments} />;
  }

  if (statsError) {
    return <ErrorState error={statsError} onRetry={refetchStats} />;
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
        getDepartmentsData={getDepartmentsData}
        isStatsPending={statsPending}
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
          getDepartmentsData={getDepartmentsData}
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

        <EmployeeTable
          employees={data?.employees}
          isPending={isPending}
          deleteEmployeeMutation={deleteEmployeeMutation}
        />

        <Pagination
          pagination={data?.pagination}
          handlePageChange={handlePageChange}
          itemLabel="employees"
        />
      </div>
    </div>
  );
};

export default Employee;
