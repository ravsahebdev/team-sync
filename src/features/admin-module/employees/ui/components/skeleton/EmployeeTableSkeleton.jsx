import Skeleton from "../../../../../../shared/ui/components/skeleton/Skeleton";
import EmployeeTableHeaderSkeleton from "./EmployeeTableHeaderSkeleton";
import EmployeeTableRowSkeleton from "./EmployeeTableRowSkeleton";

const EmployeeMobileCardSkeleton = () => {
  return (
    <div className="flex min-w-0 flex-col gap-3 rounded-xl border border-(--row-border) bg-(--bg-surface) p-4">
      {/* Top Row: Profile + Status & Action */}
      <div className="flex min-w-0 items-center justify-between gap-2">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <Skeleton className="h-10 w-10 shrink-0 rounded-full" />

          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <Skeleton className="h-5 w-[clamp(90px,30vw,150px)] max-w-full rounded-md" />
            <Skeleton className="h-4 w-[clamp(115px,40vw,190px)] max-w-full rounded-md" />
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <Skeleton className="h-6 w-[74px] rounded-full" />
          <Skeleton className="size-11 rounded-full" />
        </div>
      </div>

      {/* Bottom Row: Role, Department & Join Date */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-(--row-border) pt-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-1.5">
            <Skeleton className="size-[15px] rounded-sm" />
            <Skeleton className="h-4 w-16 rounded-md" />
          </div>

          <div className="inline-flex items-center gap-1.5">
            <Skeleton className="size-[15px] rounded-sm" />
            <Skeleton className="h-4 w-20 rounded-md" />
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5">
          <Skeleton className="size-[15px] rounded-sm" />
          <Skeleton className="h-4 w-[72px] rounded-md" />
        </div>
      </div>
    </div>
  );
};

const EmployeeTableSkeleton = ({ rows = 6 }) => {
  return (
    <div>
      {/* Mobile Card List Skeleton (below md) */}
      <div className="flex flex-col gap-3 px-2 pb-4 md:hidden">
        {Array.from({ length: rows }).map((_, index) => (
          <EmployeeMobileCardSkeleton key={index} />
        ))}
      </div>

      {/* Desktop Table Skeleton (md and above) */}
      <div className="hidden md:block">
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
    </div>
  );
};

export default EmployeeTableSkeleton;
