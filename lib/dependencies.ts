import type { Task, TaskId } from "@/types/tasks";

/** Direct prerequisites of a task, resolved to task objects. Unknown IDs are skipped. */
export function getPrerequisites(task: Task, tasksById: Map<TaskId, Task>): Task[] {
  return task.dependencies.flatMap((id) => tasksById.get(id) ?? []);
}

export interface OrderViolation {
  task: Task; /** The task that would run too early */
  prerequisite: Task; /** The prerequisite it would come before */
}

/**
 * Checks that every task comes after all of its direct prerequisites in `order`.
 * Returns the first violation found, or null if the order is valid.
 * Checking the whole order catches both a task moved above a prerequisite
 * and a prerequisite moved below a task that depends on it.
 */
export function findOrderViolation(order: TaskId[], tasksById: Map<TaskId, Task>): OrderViolation | null {
  const position = new Map(order.map((id, index) => [id, index]));

  for (const id of order) {
    const task = tasksById.get(id);
    if (!task) continue;

    for (const depId of task.dependencies) {
      const depPosition = position.get(depId);
      const prerequisite = tasksById.get(depId);
      if (depPosition === undefined || !prerequisite) continue; // unknown or not scheduled
      if (depPosition > position.get(id)!) return { task, prerequisite };
    }
  }

  return null;
}

/** Tasks that list `taskId` as a direct prerequisite. */
export function getDependents(taskId: TaskId, tasksById: Map<TaskId, Task>): Task[] {
  return Array.from(tasksById.values()).filter((t) => t.dependencies.includes(taskId));
}
