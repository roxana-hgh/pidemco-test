import type { Task, TaskId } from "@/types/tasks";

export interface TaskTiming {
  start: number; /** Relative hour the task starts */
  end: number; /** Relative hour the task ends */
}

export interface ScheduleTimings {
  byId: Map<TaskId, TaskTiming>;
  total: number; /** Total schedule duration in hours */
}

/**
 * Sequential timing from relative hour 0, no parallel work.
 * Every task counts (Completed included). Always pass the full order, never a filtered one.
 */
export function computeTimings(order: TaskId[], tasksById: Map<TaskId, Task>): ScheduleTimings {
  const byId = new Map<TaskId, TaskTiming>();
  let clock = 0;

  for (const id of order) {
    const task = tasksById.get(id);
    if (!task) continue;
    byId.set(id, { start: clock, end: clock + task.duration });
    clock += task.duration;
  }

  return { byId, total: clock };
}

/** "0h → 3h" */
export function formatTimeRange({ start, end }: TaskTiming): string {
  return `${start}h → ${end}h`;
}
