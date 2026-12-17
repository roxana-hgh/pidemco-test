import type { Task, TaskId, TaskStatus } from "@/types/tasks";
import { formatTimeRange, getTimelineTicks, type TaskTiming } from "@/lib/timing";
import { statusStyles } from "./StatusBadge";

type Props = {
  /** The full schedule order: every task gets a bar, filtered or not. */
  order: TaskId[];
  /** Tasks matching the active filters. Bars of the others are dimmed, never removed, so times stay correct. */
  visibleIds: TaskId[];
  tasksById: Map<TaskId, Task>;
  timings: Map<TaskId, TaskTiming>;
  totalHours: number;
};

const legend: TaskStatus[] = ["Completed", "Ready", "Waiting"];

/**  view of the full schedule. Same order and timings as the list */
function ScheduleTimeline({ order, visibleIds, tasksById, timings, totalHours }: Props) {
  const ticks = getTimelineTicks(totalHours);
  const percent = (hours: number) => (totalHours ? (hours / totalHours) * 100 : 0);
  const visible = new Set(visibleIds);

  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
      <ul className="flex flex-wrap items-center gap-4 border-b border-gray-100 px-4 py-2.5 text-xs text-gray-600">
        {legend.map((status) => (
          <li key={status} className="flex items-center gap-1.5">
            <span className={`size-2.5 rounded-sm ${statusStyles[status].badge}`} />
            {statusStyles[status].label}
          </li>
        ))}
      </ul>

      <div className="overflow-x-auto">
        <div className="grid min-w-160 grid-cols-[9rem_1fr] gap-x-4 px-4 py-3 md:grid-cols-[12rem_1fr]">
          {/* Hour axis */}
          <span />
          <div className="relative mx-3 h-6 border-b border-gray-200">
            {ticks.map((hour) => (
              <span
                key={hour}
                className="absolute top-0 translate-x-1/2 font-mono text-[11px] text-gray-400 tabular-nums"
                style={{ insetInlineStart: `${percent(hour)}%` }}
              >
                {hour}h
              </span>
            ))}
          </div>

          <ol className="col-span-full grid grid-cols-subgrid">
            {order.map((id) => {
              const task = tasksById.get(id);
              const timing = timings.get(id);
              if (!task || !timing) return null;
              const dim = visible.has(id) ? "" : "opacity-30";

              return (
                <li key={id} className="col-span-full grid grid-cols-subgrid items-center py-1">
                  <p className={`flex min-w-0 items-baseline gap-2 text-sm transition-opacity ${dim}`}>
                    <span className="font-mono text-xs text-gray-400 tabular-nums" dir="ltr">
                      #{task.id}
                    </span>
                    <span className="truncate text-gray-800">{task.name}</span>
                  </p>

                  <div className="relative mx-3 h-7">
                    {ticks.map((hour) => (
                      <span
                        key={hour}
                        className="absolute inset-y-0 w-px bg-gray-100"
                        style={{ insetInlineStart: `${percent(hour)}%` }}
                      />
                    ))}
                    <span
                      title={`${task.name} · ${formatTimeRange(timing)}`}
                      aria-label={`${task.name}: ${formatTimeRange(timing)}`}
                      className={`absolute inset-y-1 flex items-center justify-center overflow-hidden rounded font-mono text-[11px] font-medium tabular-nums transition-all duration-300 ${statusStyles[task.status].badge} ${dim}`}
                      style={{ insetInlineStart: `${percent(timing.start)}%`, width: `${percent(task.duration)}%` }}
                    >
                      {task.duration}h
                    </span>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}

export default ScheduleTimeline;
