import { useCallback, useMemo, useState } from "react";
import { arrayMove } from "@dnd-kit/sortable";
import type { Task, TaskId } from "@/types/tasks";
import { findOrderViolation } from "@/lib/dependencies";
import { clearSavedOrder, parseSavedOrder, readSavedOrder, saveOrder } from "@/lib/orderStorage";

/**
 * Owns the schedule order: the single ordered array of task IDs.
 * Every move is validated against the dependencies before it is committed, then saved to localStorage.
 * Browser-only: the component using it must call `use(browser())`, because the initial state reads localStorage.
 */
export function useScheduleOrder(tasks: Task[], tasksById: Map<TaskId, Task>) {
  const initialOrder = useMemo(() => tasks.map((t) => t.id), [tasks]);

  // Start from the saved order if it is still valid, otherwise from the initial order.
  const [order, setOrder] = useState<TaskId[]>(
    () => parseSavedOrder(readSavedOrder(), initialOrder, tasksById) ?? initialOrder,
  );
  const [error, setError] = useState<string | null>(null);

  const isReordered = order.some((id, index) => id !== initialOrder[index]);

  /** Moves `activeId` to the position of `overId`, or keeps the order and sets an error if a dependency would break. */
  function moveTask(activeId: TaskId, overId: TaskId) {
    const next = arrayMove(order, order.indexOf(activeId), order.indexOf(overId));
    const violation = findOrderViolation(next, tasksById);

    if (violation) {
      const { task, prerequisite } = violation;
      setError(
        `جابه‌جایی انجام نشد: «${task.name}» (#${task.id}) به «${prerequisite.name}» (#${prerequisite.id}) وابسته است و باید بعد از آن بیاید.`,
      );
      return;
    }

    setOrder(next);
    saveOrder(next);
    setError(null);
  }

  /** Restores the initial order, clears the saved order and any message. */
  function reset() {
    setOrder(initialOrder);
    clearSavedOrder();
    setError(null);
  }

  // Stable reference so the Alert's auto-hide timer is not restarted on every render.
  const dismissError = useCallback(() => setError(null), []);

  return { order, error, isReordered, moveTask, reset, dismissError };
}
