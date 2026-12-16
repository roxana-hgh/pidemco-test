import { GripVertical, SquareArrowOutUpRight } from "lucide-react";
import type { Task, TaskStatus } from "@/types/tasks";

const statusStyles: Record<TaskStatus, { label: string; badge: string; dot: string }> = {
  Completed: { label: "تکمیل‌شده", badge: "bg-emerald-50 text-emerald-700 ring-emerald-600/15", dot: "bg-emerald-500" },
  Ready: { label: "آماده", badge: "bg-sky-50 text-sky-700 ring-sky-600/15", dot: "bg-sky-500" },
  Waiting: { label: "در انتظار", badge: "bg-amber-50 text-amber-800 ring-amber-600/20", dot: "bg-amber-500" },
};

type Props = {
  task: Task;
};

function TaskItem({ task }: Props) {
  const status = statusStyles[task.status];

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
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ring-1 ring-inset ${status.badge}`}
        >
          <span className={`size-1 rounded-full ${status.dot}`} />
          {status.label}
        </span>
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
        {/* Placeholder until timing is implemented */}
        0
      </span>

      <button
        type="button"
        aria-label={`جزئیات ${task.name}`}
        className="flex size-8 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-900"
      >
        <SquareArrowOutUpRight className="size-4" />
      </button>
    </li>
  );
}

export default TaskItem;
