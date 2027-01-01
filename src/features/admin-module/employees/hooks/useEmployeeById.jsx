import { useQuery } from "@tanstack/react-query";
import { getEmployeeById } from "../api/getEmployeeById";

const useEmployeeById = (empId) => {
  return useQuery({
    queryKey: ["employee", empId],
    queryFn: () => getEmployeeById(empId),
    enabled: !!empId,
  });
};

export default useEmployeeById;
