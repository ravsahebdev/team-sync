import Skeleton from "../../../../../../shared/ui/components/skeleton/Skeleton";

const EmployeeTableHeaderSkeleton = () => {
  const columns = [
    { width: "w-20", align: "text-left pl-6" },
    { width: "w-14", align: "text-center" },
    { width: "w-12", align: "text-center" },
    { width: "w-24", align: "text-center" },
    { width: "w-20", align: "text-center" },
    { width: "w-14", align: "text-center" },
  ];

  return (
    <thead>
      <tr className="bg-(--table-header-bg)">
        {columns.map((column, index) => (
          <th key={index} className={`py-6 ${column.align}`}>
            <Skeleton className={`mx-auto h-4 ${column.width}`} />
          </th>
        ))}
      </tr>
    </thead>
  );
};
export default EmployeeTableHeaderSkeleton;
