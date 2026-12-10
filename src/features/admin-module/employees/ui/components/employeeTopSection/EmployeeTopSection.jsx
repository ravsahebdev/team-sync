import EmployeeStats from "./EmployeeStats";
import EmployeeHeader from "./EmployeeHeader";
import EmployeeStatsSkeleton from "../skeleton/EmployeeStatsSkeleton";

const EmployeeTopSection = ({
  totalEmployees,
  activeEmployees,
  inActiveEmployees,
  getDepartmentsData,
  isStatsPending,
}) => {
  return (
    <div className="px-1 flex flex-col gap-5.5">
      <EmployeeHeader />

      {isStatsPending ? (
        <EmployeeStatsSkeleton />
      ) : (
        <EmployeeStats
          totalEmployees={totalEmployees?.pagination?.total}
          activeEmployees={activeEmployees?.pagination?.total}
          inActiveEmployees={inActiveEmployees?.pagination?.total}
          getDepartmentsData={getDepartmentsData?.data?.length}
        />
      )}
    </div>
  );
};

export default EmployeeTopSection;
