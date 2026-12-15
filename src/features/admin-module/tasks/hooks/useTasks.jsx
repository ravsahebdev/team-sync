import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { getTasks } from "../api/taskApi";
import { useState } from "react";
import useDebounce from "../../../../shared/hooks/useDebounce";

const useTasks = (params = {}) => {
  const [search, setSearch] = useState("");
  const [priority, setPriority] = useState("");
  const [status, setStatus] = useState("");
  const [assignedTo, setAssignedTo] = useState("");

  const debouncedSearch = useDebounce(search, 700);

  const filters = {
    ...params,
    search: debouncedSearch,
    priority,
    status,
    assignedTo,
  };

  const { data, isPending, error } = useQuery({
    queryKey: ["tasks", filters],
    queryFn: () => getTasks(filters),
    staleTime: 10 * 60 * 1000,
    placeholderData: keepPreviousData,
  });

  return {
    data,
    isPending,
    error,
    search,
    setSearch,
    priority,
    setPriority,
    status,
    setStatus,
    assignedTo,
    setAssignedTo,
  };
};

export default useTasks;
