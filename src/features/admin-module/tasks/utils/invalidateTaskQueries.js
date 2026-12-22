const TASK_QUERY_KEYS = [
  ["tasks"],
  ["taskAnalytics"],
  ["kanban-data"],
  ["dashboardData"],
];

/**
 * Invalidate all task-related queries across list, analytics, kanban, and dashboard views.
 * Callers may await the returned Promise or invoke it fire-and-forget depending on their isPending needs.
 */
export const invalidateTaskQueries = (queryClient) =>
  Promise.all(
    TASK_QUERY_KEYS.map((queryKey) =>
      queryClient.invalidateQueries({ queryKey }),
    ),
  );
