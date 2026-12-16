import type { Task, TaskStatus } from "@/types/tasks";

export type StatusCounts = Record<TaskStatus, number>;

/** Number of tasks in each status. */
export function countByStatus(tasks: Task[]): StatusCounts {
  const counts: StatusCounts = { Completed: 0, Ready: 0, Waiting: 0 };
  for (const task of tasks) counts[task.status] += 1;
  return counts;
}
