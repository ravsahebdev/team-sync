import { useQuery } from "@tanstack/react-query";
import getDashboardData from "../api/getDashboardData";

export const useDashboard = () => {
  const { data, isPending, error, refetch } = useQuery({
    queryKey: ["dashboardData"],
    queryFn: getDashboardData,
    staleTime: 10 * 60 * 1000,
  });

  

  return {
    data,
    isPending,
    error,
    refetch,
  };
};
