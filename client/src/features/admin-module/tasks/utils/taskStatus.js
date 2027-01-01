export const TASK_STATUS_LABELS = Object.freeze({
  todo: "To Do",
  "in-progress": "In Progress",
  completed: "Completed",
});

export const TASK_STATUS_OPTIONS = Object.freeze(
  Object.entries(TASK_STATUS_LABELS).map(([value, label]) =>
    Object.freeze({ value, label }),
  ),
);
