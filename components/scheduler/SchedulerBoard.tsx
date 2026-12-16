"use client";

import type { Task } from "@/types/tasks";
import TaskList from "./TaskList";

type Props = {
  tasks: Task[];
};

function SchedulerBoard({ tasks }: Props) {
  return (
    <section className="flex flex-col gap-4">
      <TaskList tasks={tasks} />
    </section>
  );
}

export default SchedulerBoard;
