import type { Task, TaskId } from "@/types/tasks";

/** Direct prerequisites of a task, resolved to task objects. Unknown IDs are skipped. */
export function getPrerequisites(task: Task, tasksById: Map<TaskId, Task>): Task[] {
  return task.dependencies.flatMap((id) => tasksById.get(id) ?? []);
}

/** Tasks that list `taskId` as a direct prerequisite. */
export function getDependents(taskId: TaskId, tasksById: Map<TaskId, Task>): Task[] {
  return Array.from(tasksById.values()).filter((t) => t.dependencies.includes(taskId));
}
