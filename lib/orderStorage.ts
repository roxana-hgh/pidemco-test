import type { Task, TaskId } from "@/types/tasks";
import { findOrderViolation } from "./dependencies";

const STORAGE_KEY = "pidemco:schedule-order";

/**
 * Returns the saved order only if it is still usable: a JSON array holding exactly the current task IDs,
 * no duplicates, and no broken dependency. Anything else (corrupt, stale, edited by hand) gives null.
 */
export function parseSavedOrder(raw: string | null, initialOrder: TaskId[], tasksById: Map<TaskId, Task>): TaskId[] | null {
  if (!raw) return null;

  let value: unknown;
  try {
    value = JSON.parse(raw);
  } catch {
    return null;
  }

  if (!Array.isArray(value) || value.length !== initialOrder.length) return null;
  const order = value as TaskId[];
  const known = new Set(initialOrder);
  if (new Set(order).size !== order.length || !order.every((id) => known.has(id))) return null;
  if (findOrderViolation(order, tasksById)) return null;

  return order;
}

/*
 * localStorage only persists the order; the order itself lives in React state.
 * Browser-only: call these from code that never runs on the server.
 * When the browser blocks localStorage, reads return null and writes are skipped, so the app keeps working unsaved.
 */

/** Saved order as a raw string, or null if nothing is saved or localStorage is unavailable. */
export function readSavedOrder(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function saveOrder(order: TaskId[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(order));
  } catch {
    // localStorage unavailable: skip saving.
  }
}

export function clearSavedOrder() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // localStorage unavailable: nothing to clear.
  }
}
