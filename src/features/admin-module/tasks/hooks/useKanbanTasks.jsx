import { useQuery } from "@tanstack/react-query";
import { getKanbanData } from "../api/taskApi";

const useKanbanTasks = ({ enabled = true } = {}) => {
  const { data, isPending, error } = useQuery({
    queryKey: ["kanban-data"],
    queryFn: getKanbanData,
    enabled,
    staleTime: 10 * 60 * 1000,
  });

  return {
    board: data,
    isKanbanPending: isPending,
    kanbanError: error,
  };
};

export default useKanbanTasks;
