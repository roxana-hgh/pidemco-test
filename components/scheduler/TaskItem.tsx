import { GripVertical } from "lucide-react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Task, TaskId } from "@/types/tasks";
import { formatTimeRange, type TaskTiming } from "@/lib/timing";
import StatusBadge from "./StatusBadge";
import TaskDetails from "./TaskDetails";

type Props = {
  task: Task;
  timing: TaskTiming | undefined;
  tasksById: Map<TaskId, Task>;
  /** Mirrors the SortableContext `disabled` flag, for the handle's look and hint. */
  dragDisabled: boolean;
};

function TaskItem({ task, timing, tasksById, dragDisabled }: Props) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({
    id: task.id,
  });

  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      className={`col-span-full grid grid-cols-subgrid items-center group border-b border-gray-100 px-4 py-2.5 transition-colors last:border-b-0 ${
        isDragging ? "relative z-10 rounded-xl bg-white shadow-lg ring-1 ring-gray-200" : "hover:bg-gray-50/70"
      }`}
    >
      <button
        type="button"
        ref={setActivatorNodeRef}
        {...attributes}
        {...listeners}
        aria-label={`جابه‌جایی ${task.name}`}
        title={dragDisabled ? "جابه‌جایی هنگام فیلتر غیرفعال است" : undefined}
        className={`flex size-8 touch-none items-center justify-center rounded-lg transition-colors ${
          dragDisabled
            ? "cursor-not-allowed text-gray-200"
            : "cursor-grab text-gray-400 group-hover:text-gray-600 hover:bg-gray-100 active:cursor-grabbing"
        }`}
      >
        <GripVertical className="size-4" />
      </button>

      <span className="font-mono text-xs tabular-nums text-gray-400" dir="ltr">
        #{task.id}
      </span>

      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-gray-900">{task.name}</p>
        {/* Tablet: workshop under the name instead of its own column. */}
        <p className="truncate text-xs text-gray-500 lg:hidden">{task.workshop}</p>
      </div>

      <span className="hidden truncate text-sm text-gray-500 lg:block">{task.workshop}</span>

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

      <span className="hidden text-center font-mono text-sm tabular-nums text-gray-700 lg:block" dir="ltr">
        {task.duration}h
      </span>

      <div className="flex flex-col items-center">
        <span className="font-mono text-sm tabular-nums text-gray-700" dir="ltr">
          {timing ? formatTimeRange(timing) : "—"}
        </span>
        {/* Tablet: duration under the time range instead of its own column. */}
        <span className="text-xs text-gray-500 lg:hidden">
          مدت{" "}
          <span className="font-mono tabular-nums" dir="ltr">
            {task.duration}h
          </span>
        </span>
      </div>

      <TaskDetails task={task} tasksById={tasksById} />
    </li>
  );
}

export default TaskItem;
