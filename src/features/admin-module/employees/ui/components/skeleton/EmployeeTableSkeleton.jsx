import EmployeeTableHeaderSkeleton from "./EmployeeTableHeaderSkeleton";
import EmployeeTableRowSkeleton from "./EmployeeTableRowSkeleton";

const EmployeeTableSkeleton = ({ rows = 6 }) => {
  return (
    <div>
      <table className="w-full table-fixed border-separate border-spacing-0 bg-(--bg-surface)">
        <colgroup>
          <col className="w-[32%]" />
          <col className="w-[14%]" />
          <col className="w-[18%]" />
          <col className="w-[12%]" />
          <col className="w-[14%]" />
          <col className="w-[10%]" />
        </colgroup>

        <EmployeeTableHeaderSkeleton />

        <tbody>
          {Array.from({ length: rows }).map((_, index) => (
            <EmployeeTableRowSkeleton key={index} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeTableSkeleton;
