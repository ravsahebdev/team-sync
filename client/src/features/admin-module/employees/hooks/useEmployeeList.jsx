import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState } from "react";

import { getAllEmployees } from "../api/getAllEmployees";
import useDebounce, {
  SEARCH_DEBOUNCE_MS,
} from "../../../../shared/hooks/useDebounce";

const useEmployeeList = () => {
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [department, setDepartment] = useState("");
  const [status, setStatus] = useState("");

  const debouncedSearch = useDebounce(search, SEARCH_DEBOUNCE_MS);
  const normalizedSearch = debouncedSearch.trim();

  const filterKey = `${normalizedSearch}|${role}|${department}|${status}`;
  const [pagination, setPagination] = useState({ page: 1, filterKey });
  const requestedPage = pagination.filterKey === filterKey ? pagination.page : 1;

  if (pagination.filterKey !== filterKey) {
    setPagination({ page: 1, filterKey });
  }

  // Employee Table Query
  const { data, isPending, isFetching, error, refetch } = useQuery({
    queryKey: [
      "employees",
      requestedPage,
      normalizedSearch,
      role,
      department,
      status,
    ],
    queryFn: () =>
      getAllEmployees({
        params: {
          page: requestedPage,
          limit: 20,
          status,
          role,
          department,
          search: normalizedSearch,
        },
      }),
    staleTime: 10 * 60 * 1000,
    placeholderData: keepPreviousData,
  });

  const totalPages = data?.pagination?.totalPages;
  const lastPage =
    typeof totalPages === "number" ? Math.max(totalPages, 1) : null;

  if (lastPage !== null && requestedPage > lastPage) {
    setPagination({ page: lastPage, filterKey });
  }

  // Pagination Handler
  const handlePageChange = (newPage) => {
    if (newPage < 1) return;
    if (newPage > data?.pagination?.totalPages) return;

    setPagination({ page: newPage, filterKey });
  };

  return {
    data,
    isPending,
    isFetching,
    error,
    refetch,

    handlePageChange,

    search,
    setSearch,
    normalizedSearch,

    role,
    setRole,

    department,
    setDepartment,

    status,
    setStatus,
  };
};

export default useEmployeeList;
