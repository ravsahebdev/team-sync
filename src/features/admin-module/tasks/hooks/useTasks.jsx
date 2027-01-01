import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { getTasks } from "../api/taskApi";
import { useEffect, useState } from "react";
import useDebounce, {
  SEARCH_DEBOUNCE_MS,
} from "../../../../shared/hooks/useDebounce";

const useTasks = (params = {}, { enabled = true } = {}) => {
  const [search, setSearch] = useState("");
  const [priority, setPriority] = useState("");
  const [status, setStatus] = useState("");
  const [assignedTo, setAssignedTo] = useState("");

  const debouncedSearch = useDebounce(search, SEARCH_DEBOUNCE_MS);
  const normalizedSearch = debouncedSearch.trim();

  const filterKey = `${normalizedSearch}|${priority}|${status}|${assignedTo}`;
  const [pagination, setPagination] = useState({ page: 1, filterKey });
  const page = pagination.filterKey === filterKey ? pagination.page : 1;

  // Keep pagination state synchronized with filterKey so reverting to an earlier filter never restores a stale page
  useEffect(() => {
    if (pagination.filterKey !== filterKey) {
      setPagination({ page: 1, filterKey });
    }
  }, [pagination.filterKey, filterKey]);

  const filters = {
    ...params,
    page,
    limit: 10,
    search: normalizedSearch,
    priority,
    status,
    assignedTo,
  };

  const {
    data,
    isPending,
    isError,
    isFetching,
    isPlaceholderData,
    error,
    refetch,
  } = useQuery({
    queryKey: ["tasks", filters],
    queryFn: () => getTasks(filters),
    enabled,
    staleTime: 10 * 60 * 1000,
    placeholderData: keepPreviousData,
  });

  // Navigate to the last valid page if current page becomes out of bounds (e.g., after deleting the last item on the last page)
  useEffect(() => {
    if (isPlaceholderData || !data?.pagination) return;

    const totalPages = data.pagination.totalPages ?? 1;
    const targetPage = Math.max(1, totalPages);

    if (page > targetPage) {
      setPagination({ page: targetPage, filterKey });
    }
  }, [data, isPlaceholderData, page, filterKey]);

  // Pagination Handler
  const handlePageChange = (newPage) => {
    if (newPage < 1) return;
    if (newPage > data?.pagination?.totalPages) return;

    setPagination({ page: newPage, filterKey });
  };

  return {
    data,
    isPending,
    isError,
    isFetching,
    error,
    refetch,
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
