import { useQuery } from "@tanstack/react-query";
import { getAllEmployees } from "../api/getAllEmployees";
import { EMPLOYEE_ROLE, EMPLOYEE_STATUS } from "../constants/employeeOptions";

const useEmployeeStats = () => {
  // Total Employees
  const {
    data: totalData,
    isPending: totalPending,
    isFetching: totalFetching,
    error: totalError,
    refetch: refetchTotal,
  } = useQuery({
    queryKey: ["total-employees"],
    queryFn: () =>
      getAllEmployees({
        params: {
          page: 1,
          limit: 1,
          role: EMPLOYEE_ROLE.EMPLOYEE,
          status: "",
          department: "",
          search: "",
        },
      }),
    staleTime: 10 * 60 * 1000,
  });

  // Active Employees
  const {
    data: activeData,
    isPending: activePending,
    isFetching: activeFetching,
    error: activeError,
    refetch: refetchActive,
  } = useQuery({
    queryKey: ["active-employees"],
    queryFn: () =>
      getAllEmployees({
        params: {
          page: 1,
          limit: 1,
          role: EMPLOYEE_ROLE.EMPLOYEE,
          status: EMPLOYEE_STATUS.ACTIVE,
          department: "",
          search: "",
        },
      }),
    staleTime: 10 * 60 * 1000,
  });

  const total = totalData?.pagination?.total;
  const active = activeData?.pagination?.total;
  const inactive =
    typeof total === "number" && typeof active === "number"
      ? Math.max(total - active, 0)
      : undefined;

  return {
    totalEmployees: total,
    activeEmployees: active,
    inActiveEmployees: inactive,
    isStatsPending: totalPending || activePending,
    isStatsFetching: totalFetching || activeFetching,

    statsError: totalError || activeError,

    refetchStats: () => Promise.all([refetchTotal(), refetchActive()]),
  };
};

export default useEmployeeStats;
