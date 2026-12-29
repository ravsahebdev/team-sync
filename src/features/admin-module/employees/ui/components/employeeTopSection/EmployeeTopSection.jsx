import EmployeeHeader from "./EmployeeHeader";
import EmployeeStats from "./EmployeeStats";

const EmployeeTopSection = ({
  totalEmployees,
  activeEmployees,
  inActiveEmployees,
  getDepartmentsData,
}) => {
  return (
    <div className="flex flex-col gap-4 sm:gap-5.5">
      <EmployeeHeader />

      <EmployeeStats
        totalEmployees={totalEmployees?.pagination?.total}
        activeEmployees={activeEmployees?.pagination?.total}
        inActiveEmployees={inActiveEmployees?.pagination?.total}
        getDepartmentsData={getDepartmentsData?.length}
      />
    </div>
  );
};

export default EmployeeTopSection;
