import { useCallback, useState } from "react";
import { arrayMove } from "@dnd-kit/sortable";
import type { Task, TaskId } from "@/types/tasks";
import { findOrderViolation } from "@/lib/dependencies";

/**
 * Owns the schedule order: the single ordered array of task IDs.
 * Every move is validated against the dependencies before it is committed.
 */
export function useScheduleOrder(tasks: Task[], tasksById: Map<TaskId, Task>) {
  const [order, setOrder] = useState<TaskId[]>(() => tasks.map((t) => t.id));
  const [error, setError] = useState<string | null>(null);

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
    setError(null);
  }

  // Stable reference so the Alert's auto-hide timer is not restarted on every render.
  const dismissError = useCallback(() => setError(null), []);

  return { order, error, moveTask, dismissError };
}
