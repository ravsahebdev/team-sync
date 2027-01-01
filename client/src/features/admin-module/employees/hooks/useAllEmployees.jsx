import { useQuery } from "@tanstack/react-query";
import { getAllEmployees } from "../api/getAllEmployees";

const useAllEmployees = () => {
  return useQuery({
    queryKey: ["all-employees"],
    queryFn: () =>
      getAllEmployees({
        params: {
          page: 1,
          limit: 1000,
          role: "",
          status: "",
          department: "",
          search: "",
        },
      }),
    staleTime: 10 * 60 * 1000,
  });
};

export default useAllEmployees;
