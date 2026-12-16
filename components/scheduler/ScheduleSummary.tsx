import { CircleCheck, CirclePlay, Clock, Hourglass, ListChecks, type LucideIcon } from "lucide-react";
import type { TaskStatus } from "@/types/tasks";
import type { StatusCounts } from "@/lib/status";
import { statusStyles } from "./StatusBadge";

type Props = {
  taskCount: number;
  totalHours: number;
  statusCounts: StatusCounts;
};

const statusItems: { status: TaskStatus; icon: LucideIcon }[] = [
  { status: "Completed", icon: CircleCheck },
  { status: "Ready", icon: CirclePlay },
  { status: "Waiting", icon: Hourglass },
];

function ScheduleSummary({ taskCount, totalHours, statusCounts }: Props) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-4 md:flex-row md:items-center md:justify-between">
      <div className="flex items-center gap-6 px-1">
        <Metric icon={Clock} iconClass="bg-gray-900 text-white" label="مدت کل برنامه" value={`${totalHours}h`} />
        <span className="h-10 w-px bg-gray-200" />
        <Metric icon={ListChecks} iconClass="bg-gray-100 text-gray-700" label="تعداد تسک‌ها" value={taskCount} />
      </div>

      <ul className="grid grid-cols-3 gap-2">
        {statusItems.map(({ status, icon: Icon }) => (
          <li key={status} className="flex items-center gap-3 rounded-xl bg-gray-50/40 border border-gray-50 px-3 py-2.5">
            <span
              className={`flex size-7 shrink-0 items-center justify-center rounded-lg ring-1 ring-inset ${statusStyles[status].badge}`}
            >
              <Icon className="size-4" />
            </span>
            <div className="flex flex-col">
              <span className="text-lg font-semibold leading-tight text-gray-900 tabular-nums">
                {statusCounts[status]}
              </span>
              <span className="text-xs text-gray-500">{statusStyles[status].label}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

type MetricProps = { icon: LucideIcon; iconClass: string; label: string; value: string | number };

function Metric({ icon: Icon, iconClass, label, value }: MetricProps) {
  return (
    <div className="flex items-center gap-3">
      <span className={`flex size-8 items-center justify-center rounded-lg ${iconClass}`}>
        <Icon className="size-4" />
      </span>
      <div className="flex flex-col">
        <span className="text-xs text-gray-500">{label}</span>
        <span className="text-2xl font-semibold leading-tight tracking-tight text-gray-900 tabular-nums">
          {value}
        </span>
      </div>
    </div>
  );
}

export default ScheduleSummary;
