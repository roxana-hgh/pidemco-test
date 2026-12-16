import { tasks } from "@/data/tasks";
import type { Task } from "@/types/tasks";

/** Simulates a network request: resolves with the initial tasks after a short delay. */
export function getTasks(delayMs = 800): Promise<Task[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(tasks), delayMs);
  });
}
