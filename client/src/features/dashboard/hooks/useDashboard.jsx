import { useQuery } from "@tanstack/react-query";
import getDashboardData from "../api/getDashboardData";

const useDashboard = () => {
  return useQuery({
    queryKey: ["dashboardData"],
    queryFn: ({ signal }) => getDashboardData(signal),
    staleTime: 10 * 60 * 1000,
  });
};
export default useDashboard;
