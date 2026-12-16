"use client";

import { useMemo } from "react";
import type { Task } from "@/types/tasks";
import { countByStatus } from "@/lib/status";
import { computeTimings } from "@/lib/timing";
import { useScheduleOrder } from "@/hooks/useScheduleOrder";
import Alert from "@/components/ui/Alert";
import ScheduleSummary from "./ScheduleSummary";
import ScheduleToolbar from "./ScheduleToolbar";
import TaskList from "./TaskList";

type Props = {
  tasks: Task[];
};

function SchedulerBoard({ tasks }: Props) {
  const tasksById = useMemo(() => new Map(tasks.map((t) => [t.id, t])), [tasks]);
  const { order, error, isReordered, moveTask, reset, dismissError } = useScheduleOrder(tasks, tasksById);

  // Always computed from the full order, never from a filtered view.
  const timings = useMemo(() => computeTimings(order, tasksById), [order, tasksById]);
  const statusCounts = useMemo(() => countByStatus(tasks), [tasks]);

  return (
    <section className="flex flex-col gap-8">
      <ScheduleSummary taskCount={order.length} totalHours={timings.total} statusCounts={statusCounts} />

      <div className="flex flex-col gap-4">
        <ScheduleToolbar canReset={isReordered} onReset={reset} />
        {error && <Alert message={error} onDismiss={dismissError} />}
        <TaskList order={order} tasksById={tasksById} timings={timings.byId} onMove={moveTask} />
      </div>
    </section>
  );
}

export default SchedulerBoard;
