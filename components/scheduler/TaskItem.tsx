import { GripVertical } from "lucide-react";
import type { Task, TaskId } from "@/types/tasks";
import { formatTimeRange, type TaskTiming } from "@/lib/timing";
import StatusBadge from "./StatusBadge";
import TaskDetails from "./TaskDetails";

type Props = {
  task: Task;
  timing: TaskTiming | undefined;
  tasksById: Map<TaskId, Task>;
};

function TaskItem({ task, timing, tasksById }: Props) {
  return (
    <li
      className="col-span-full grid grid-cols-subgrid items-center group border-b border-gray-100 px-4 py-2.5 transition-colors last:border-b-0 hover:bg-gray-50/70"
    >
      <button
        type="button"
        aria-label={`جابه‌جایی ${task.name}`}
        className="flex size-8 cursor-grab items-center justify-center rounded-lg text-gray-400 transition-colors group-hover:text-gray-600 hover:bg-gray-100"
      >
        <GripVertical className="size-4" />
      </button>

      <span className="font-mono text-xs tabular-nums text-gray-400" dir="ltr">
        #{task.id}
      </span>

      <p className="truncate text-sm font-medium text-gray-900">{task.name}</p>

      <span className="truncate text-sm text-gray-500">{task.workshop}</span>

      <span>
        <StatusBadge status={task.status} />
      </span>

      <span className="flex flex-wrap gap-1">
        {task.dependencies.length ? (
          task.dependencies.map((depId) => (
            <span
              key={depId}
              className="rounded-md bg-gray-50 px-1.5 py-0.5 font-mono text-[11px] tabular-nums text-gray-600 ring-1 ring-inset ring-gray-200"
            >
              {depId}
            </span>
          ))
        ) : (
          <span className="text-sm text-gray-300">—</span>
        )}
      </span>

      <span className="text-center font-mono text-sm tabular-nums text-gray-700" dir="ltr">
        {task.duration}h
      </span>

      <span className="text-center font-mono text-sm tabular-nums text-gray-700" dir="ltr">
        {timing ? formatTimeRange(timing) : "—"}
      </span>

      <TaskDetails task={task} tasksById={tasksById} />
    </li>
  );
}

export default TaskItem;
