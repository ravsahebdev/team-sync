import Skeleton from "../../../../../../shared/ui/components/skeleton/Skeleton";

const EmployeeTableRowSkeleton = () => {
  return (
    <tr>
      {/* Profile */}
      <td className="border-b border-(--row-border) py-5 pl-6 pr-3">
        <div className="flex min-w-0 items-center gap-3">
          <Skeleton className="h-12 w-12 shrink-0 rounded-full" />

          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <Skeleton className="h-4 w-28 max-w-full rounded-md" />
            <Skeleton className="h-3 w-36 max-w-full rounded-md" />
          </div>
        </div>
      </td>

      {/* Status */}
      <td className="border-b border-(--row-border)">
        <Skeleton className="mx-auto h-9 w-24 rounded-full" />
      </td>

      {/* Role */}
      <td className="border-b border-(--row-border)">
        <div className="flex items-center justify-center gap-2">
          <Skeleton className="size-5 rounded-md" />
          <Skeleton className="h-4 w-16 rounded-md" />
        </div>
      </td>

      {/* Department */}
      <td className="border-b border-(--row-border)">
        <div className="flex items-center justify-center gap-2">
          <Skeleton className="size-5 rounded-md" />
          <Skeleton className="h-4 w-16 rounded-md" />
        </div>
      </td>

      {/* Join Date */}
      <td className="border-b border-(--row-border)">
        <Skeleton className="mx-auto h-4 w-20 rounded-md" />
      </td>

      {/* Action */}
      <td className="border-b border-(--row-border)">
        <Skeleton className="mx-auto size-8 rounded-lg" />
      </td>
    </tr>
  );
};

export default EmployeeTableRowSkeleton;
