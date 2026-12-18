import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { getTasks } from "../api/taskApi";
import { useEffect, useState } from "react";
import useDebounce from "../../../../shared/hooks/useDebounce";

const useTasks = (params = {}) => {
  const [page, setPage] = useState(1);

  const [search, setSearch] = useState("");
  const [priority, setPriority] = useState("");
  const [status, setStatus] = useState("");
  const [assignedTo, setAssignedTo] = useState("");

  const debouncedSearch = useDebounce(search, 700);
  const normalizedSearch = debouncedSearch.trim();

  // Reset page when filters change
  useEffect(() => {
    setPage(1);
  }, [priority, status, assignedTo, normalizedSearch]);

  const filters = {
    ...params,
    page,
    limit: 10,
    search: normalizedSearch,
    priority,
    status,
    assignedTo,
  };

  const { data, isPending, error } = useQuery({
    queryKey: ["tasks", filters, page],
    queryFn: () => getTasks(filters),
    staleTime: 10 * 60 * 1000,
    placeholderData: keepPreviousData,
  });

  // Pagination Handler
  const handlePageChange = (newPage) => {
    if (newPage < 1) return;
    if (newPage > data?.pagination?.totalPages) return;

    setPage(newPage);
  };

  return {
    data,
    isPending,
    error,
    search,
    setSearch,
    handlePageChange,
    priority,
    setPriority,
    status,
    setStatus,
    assignedTo,
    setAssignedTo,
  };
};

export default useTasks;
