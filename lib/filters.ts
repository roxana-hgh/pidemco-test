import type { Task, TaskId, TaskStatus } from "@/types/tasks";

/** Active filters. `null` means "all" for that field. */
export type TaskFilters = {
  workshop: string | null;
  status: TaskStatus | null;
};

export const EMPTY_FILTERS: TaskFilters = { workshop: null, status: null };

/** True when at least one filter is set. */
export function hasActiveFilters(filters: TaskFilters): boolean {
  return filters.workshop !== null || filters.status !== null;
}

/** True when the task matches every active filter. */
export function matchesFilters(task: Task, filters: TaskFilters): boolean {
  return (
    (filters.workshop === null || task.workshop === filters.workshop) &&
    (filters.status === null || task.status === filters.status)
  );
}

/**
 * IDs of the tasks to show, in schedule order.
 * A derived view: it never changes `order` or the task data.
 */
export function filterOrder(order: TaskId[], tasksById: Map<TaskId, Task>, filters: TaskFilters): TaskId[] {
  if (!hasActiveFilters(filters)) return order;
  return order.filter((id) => {
    const task = tasksById.get(id);
    return task !== undefined && matchesFilters(task, filters);
  });
}

/** Unique workshop names, in order of first appearance. */
export function getWorkshops(tasks: Task[]): string[] {
  return [...new Set(tasks.map((t) => t.workshop))];
}
