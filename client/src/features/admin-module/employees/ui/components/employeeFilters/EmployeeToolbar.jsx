import SearchInput from "../../../../../../shared/ui/components/SearchInput";
import Filters from "./Filters";

const EmployeeToolbar = ({
  search,
  setSearch,
  role,
  setRole,
  department,
  setDepartment,
  status,
  setStatus,
  departments,
  handleExport,
  exportPending,
}) => {
  return (
    <div className="flex flex-col gap-4 p-3 sm:p-5 md:p-6">
      <SearchInput
        Inputplaceholder="Search by name..."
        ariaLabel="Search employees by name"
        searchValue={search}
        onChangeHandler={setSearch}
        variant="gray"
      />

      <Filters
        role={role}
        setRole={setRole}
        department={department}
        setDepartment={setDepartment}
        status={status}
        setStatus={setStatus}
        departments={departments}
        handleExport={handleExport}
        exportPending={exportPending}
      />
    </div>
  );
};

export default EmployeeToolbar;
