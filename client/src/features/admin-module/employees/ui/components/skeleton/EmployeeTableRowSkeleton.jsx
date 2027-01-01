import Skeleton from "../../../../../../shared/ui/components/skeleton/Skeleton";

const EmployeeTableRowSkeleton = () => {
  return (
    <tr>
      {/* Profile */}
      <td className="border-b border-(--row-border) py-5 pl-6 pr-3">
        <div className="flex min-w-0 items-center gap-3">
          <Skeleton className="h-12 w-12 shrink-0 rounded-full" />

          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <Skeleton className="h-5 w-[clamp(84px,11vw,140px)] max-w-full rounded-md" />
            <Skeleton className="h-4 w-[clamp(110px,15vw,185px)] max-w-full rounded-md" />
          </div>
        </div>
      </td>

      {/* Status */}
      <td className="border-b border-(--row-border) text-center">
        <Skeleton className="mx-auto h-9 w-[92px] rounded-full" />
      </td>

      {/* Role */}
      <td className="border-b border-(--row-border)">
        <div className="flex items-center justify-center gap-2">
          <Skeleton className="size-5 shrink-0 rounded-md" />
          <Skeleton className="h-5 w-[clamp(52px,6vw,76px)] rounded-md" />
        </div>
      </td>

      {/* Department */}
      <td className="border-b border-(--row-border)">
        <div className="flex items-center justify-center gap-2">
          <Skeleton className="size-5 shrink-0 rounded-md" />
          <Skeleton className="h-5 w-[clamp(60px,7vw,92px)] rounded-md" />
        </div>
      </td>

      {/* Join Date */}
      <td className="border-b border-(--row-border) text-center">
        <div className="flex items-center justify-center gap-1.5">
          <Skeleton className="size-4 shrink-0 rounded-sm" />
          <Skeleton className="h-5 w-20 rounded-md" />
        </div>
      </td>

      {/* Action */}
      <td className="border-b border-(--row-border)">
        <Skeleton className="mx-auto size-11 rounded-full" />
      </td>
    </tr>
  );
};

export default EmployeeTableRowSkeleton;
