import Skeleton from "../../../../../../shared/ui/components/skeleton/Skeleton";

const EmployeeTableHeaderSkeleton = () => {
  const columns = [
    { width: "w-14", align: "text-left pl-6", center: false },
    { width: "w-14", align: "text-center", center: true },
    { width: "w-10", align: "text-center", center: true },
    { width: "w-24", align: "text-center", center: true },
    { width: "w-20", align: "text-center", center: true },
    { width: "w-14", align: "text-center", center: true },
  ];

  return (
    <thead>
      <tr className="bg-(--table-header-bg)">
        {columns.map((column, index) => (
          <th key={index} className={`py-5 ${column.align}`}>
            <Skeleton
              className={`h-6 ${column.width} ${
                column.center ? "mx-auto" : ""
              } rounded-md`}
            />
          </th>
        ))}
      </tr>
    </thead>
  );
};

export default EmployeeTableHeaderSkeleton;
