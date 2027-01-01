import { useQuery } from "@tanstack/react-query";
import { getDepartments } from "../api/getDepartments";

const useDepartments = () => {
  const { data, isPending, isFetching, error, refetch } = useQuery({
    queryKey: ["departments"],
    queryFn: getDepartments,
    staleTime: 10 * 60 * 1000,
  });

  return {
    data,
    isPending,
    isFetching,
    error,
    refetch,
  };
};

export default useDepartments;
