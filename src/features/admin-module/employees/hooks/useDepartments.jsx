import { useQuery } from "@tanstack/react-query";
import { getDepartments } from "../api/getDepartments";

const useDepartments = () => {
  const {
    data: getDepartmentsData,
    isPending: departmentsPending,
    error: departmentsError,
    refetch: refetchDepartments,
  } = useQuery({
    queryKey: ["departments"],
    queryFn: getDepartments,
    staleTime: 10 * 60 * 1000,
  });

  return {
    getDepartmentsData,
    departmentsPending,
    departmentsError,
    refetchDepartments,
  };
};

export default useDepartments;
