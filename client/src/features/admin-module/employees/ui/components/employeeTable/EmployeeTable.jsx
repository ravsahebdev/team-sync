import EmployeeTableHeader from "./EmployeeTableHeader";
import EmployeeRow from "./EmployeeRow";
import EmployeeTableRowSkeleton from "../skeleton/EmployeeTableRowSkeleton";

const EmployeeTable = ({
  employees,
  deleteEmployeeMutation,
  isRefreshing = false,
}) => {
  return (
    <div
      aria-busy={isRefreshing}
      className={`transition-opacity ${
        isRefreshing ? "opacity-60" : "opacity-100"
      }`}
    >
      <p className="sr-only" role="status" aria-live="polite">
        {isRefreshing ? "Updating employee list..." : ""}
      </p>

      {/* responsive Card List (below md) */}
      <div className="flex flex-col gap-3 px-2 pb-4 md:hidden">
        {employees?.length > 0 ? (
          employees.map((employee) => (
            <EmployeeRow
              key={employee._id}
              employee={employee}
              variant="responsive"
              deleteEmployee={deleteEmployeeMutation.mutate}
              isDeleting={deleteEmployeeMutation.isPending}
            />
          ))
        ) : isRefreshing ? (
          Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="h-28 animate-pulse rounded-xl border border-(--row-border) bg-(--bg-surface)"
            />
          ))
        ) : (
          <div className="py-20 text-center">
            <h3 className="text-lg font-semibold text-(--text-primary)">
              No employees found
            </h3>

            <p className="mt-2 text-sm text-(--text-secondary)">
              Try changing your search or filters.
            </p>
          </div>
        )}
      </div>

      {/* Desktop Table (md and above — unchanged) */}
      <div className="hidden md:block">
        <table className="w-full table-fixed bg-(--bg-surface) border-separate border-spacing-0">
          <colgroup>
            <col className="w-[30%]" />
            <col className="w-[14%]" />
            <col className="w-[18%]" />
            <col className="w-[14%]" />
            <col className="w-[14%]" />
            <col className="w-[10%]" />
          </colgroup>

          <EmployeeTableHeader />

          <tbody>
            {employees?.length > 0 ? (
              employees.map((employee) => (
                <EmployeeRow
                  key={employee._id}
                  employee={employee}
                  deleteEmployee={deleteEmployeeMutation.mutate}
                  isDeleting={deleteEmployeeMutation.isPending}
                />
              ))
            ) : isRefreshing ? (
              Array.from({ length: 3 }).map((_, index) => (
                <EmployeeTableRowSkeleton key={index} />
              ))
            ) : (
              <tr>
                <td colSpan="6" className="py-20 text-center">
                  <h3 className="text-lg font-semibold text-(--text-primary)">
                    No employees found
                  </h3>

                  <p className="mt-2 text-sm text-(--text-secondary)">
                    Try changing your search or filters.
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EmployeeTable;
