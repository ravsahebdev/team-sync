import { useQuery } from "@tanstack/react-query";
import { getAllEmployees } from "../../employees/api/getAllEmployees";

const useTaskAssignees = () => {
  return useQuery({
    queryKey: ["all-employees"],
    queryFn: () =>
      getAllEmployees({
        params: {
          page: 1,
          limit: 1000,
          role: "employee",
          status: "",
          department: "",
          search: "",
        },
      }),
    staleTime: 10 * 60 * 1000,
  });
};

export default useTaskAssignees;
