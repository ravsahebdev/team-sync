import { useQuery } from "@tanstack/react-query";
import { getEmployeeById } from "../api/getEmployeeById";

const useEmployeeById = (empId) => {
  return useQuery({
    queryKey: ["employee", empId],
    queryFn: () => getEmployeeById(empId),
    enabled: !!empId,
    staleTime: 10 * 60 * 1000,
  });
};

export default useEmployeeById;
