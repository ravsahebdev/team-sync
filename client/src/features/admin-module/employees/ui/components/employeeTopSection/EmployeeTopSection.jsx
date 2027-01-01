import EmployeeHeader from "./EmployeeHeader";
import EmployeeStats from "./EmployeeStats";

const EmployeeTopSection = ({
  totalEmployees,
  activeEmployees,
  inactiveEmployees,
  departments,
}) => {
  return (
    <div className="flex flex-col gap-4 sm:gap-5.5">
      <EmployeeHeader />

      <EmployeeStats
        totalEmployees={totalEmployees}
        activeEmployees={activeEmployees}
        inactiveEmployees={inactiveEmployees}
        departmentCount={departments?.length}
      />
    </div>
  );
};

export default EmployeeTopSection;
