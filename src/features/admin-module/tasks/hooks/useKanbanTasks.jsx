import { useQuery } from "@tanstack/react-query";
import { getKanbanData } from "../api/taskApi";

const useKanbanTasks = ({ enabled = true } = {}) => {
  const query = useQuery({
    queryKey: ["kanban-data"],
    queryFn: getKanbanData,
    enabled,
    staleTime: 10 * 60 * 1000,
  });

  return {
    board: query.data ?? {},
    isKanbanPending: query.isPending,
    isKanbanFetching: query.isFetching,
    kanbanError: query.error,
    isKanbanError: query.isError,
    refetchKanban: query.refetch,
  };
};

export default useKanbanTasks;
