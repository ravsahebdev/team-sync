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
      <table className="w-full table-fixed bg-(--bg-surface) border-separate border-spacing-0">
        <colgroup>
          <col className="w-[32%]" />
          <col className="w-[14%]" />
          <col className="w-[18%]" />
          <col className="w-[12%]" />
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
  );
};

export default EmployeeTable;
