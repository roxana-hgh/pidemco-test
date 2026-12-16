"use client";

import { useMemo, useState } from "react";
import type { Task, TaskId } from "@/types/tasks";
import { countByStatus } from "@/lib/status";
import { computeTimings } from "@/lib/timing";
import ScheduleSummary from "./ScheduleSummary";
import TaskList from "./TaskList";

type Props = {
  tasks: Task[];
};

function SchedulerBoard({ tasks }: Props) {
  const tasksById = useMemo(() => new Map(tasks.map((t) => [t.id, t])), [tasks]);

  // Single source of truth for the schedule order.
  const [order] = useState<TaskId[]>(() => tasks.map((t) => t.id));

  // Always computed from the full order, never from a filtered view.
  const timings = useMemo(() => computeTimings(order, tasksById), [order, tasksById]);
  const statusCounts = useMemo(() => countByStatus(tasks), [tasks]);

  return (
    <section className="flex flex-col gap-5">
      <ScheduleSummary taskCount={order.length} totalHours={timings.total} statusCounts={statusCounts} />
      {/* Filters + reset toolbar goes here, between the summary and the list. */}
      <TaskList order={order} tasksById={tasksById} timings={timings.byId} />
    </section>
  );
}

export default SchedulerBoard;
