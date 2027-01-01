const DEPARTMENT_QUERY_KEYS = [["departments"]];

/**
 * Invalidate department queries affected by department mutations.
 * Cross-module employee query invalidation is intentionally deferred until
 * backend cross-entity synchronization is confirmed.
 */
export const invalidateDepartmentQueries = (queryClient) =>
  Promise.all(
    DEPARTMENT_QUERY_KEYS.map((queryKey) =>
      queryClient.invalidateQueries({ queryKey }),
    ),
  );
