"use client";

import { useMemo, useState } from "react";
import type { Task, TaskId } from "@/types/tasks";
import { computeTimings } from "@/lib/timing";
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

  return (
    <section className="flex flex-col gap-5">
      <TaskList order={order} tasksById={tasksById} timings={timings.byId} />
    </section>
  );
}

export default SchedulerBoard;
