import { useQuery } from "@tanstack/react-query";
import { getDepartments } from "../../employees/api/getDepartments";

export const useDepartment = () => {
  const { data, isPending, error, refetch } = useQuery({
    queryKey: ["departments"],
    queryFn: getDepartments,
    staleTime: 10 * 60 * 1000,
  });

  return {
    data,
    isPending,
    error,
    refetch,
  };
};
