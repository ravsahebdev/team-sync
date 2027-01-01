import { useMemo } from "react";
import useAllEmployees from "./useAllEmployees";
import { isActiveStatus } from "../constants/employeeOptions";

const useEmployeeStats = () => {
  const { data, isPending, isFetching, error, refetch } = useAllEmployees();

  const { totalEmployees, activeEmployees, inactiveEmployees } = useMemo(() => {
    const employees = data?.employees;
    const serverTotal = data?.pagination?.total;
    const isComplete =
      Array.isArray(employees) &&
      (typeof serverTotal !== "number" || employees.length >= serverTotal);

    const total =
      typeof serverTotal === "number" ? serverTotal : employees?.length;
    const active = isComplete
      ? employees.filter((e) => isActiveStatus(e.status)).length
      : undefined;
    const inactive = isComplete ? employees.length - active : undefined;

    return {
      totalEmployees: total,
      activeEmployees: active,
      inactiveEmployees: inactive,
    };
  }, [data]);

  return {
    totalEmployees,
    activeEmployees,
    inactiveEmployees,
    isStatsPending: isPending,
    isStatsFetching: isFetching,
    statsError: error,
    refetchStats: refetch,
  };
};

export default useEmployeeStats;
