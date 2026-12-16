import type { TaskStatus } from "@/types/tasks";

export const statusStyles: Record<TaskStatus, { label: string; badge: string; dot: string }> = {
  Completed: { label: "تکمیل‌شده", badge: "bg-emerald-50 text-emerald-700 ring-emerald-600/15", dot: "bg-emerald-500" },
  Ready: { label: "آماده", badge: "bg-sky-50 text-sky-700 ring-sky-600/15", dot: "bg-sky-500" },
  Waiting: { label: "در انتظار", badge: "bg-amber-50 text-amber-800 ring-amber-600/20", dot: "bg-amber-500" },
};

function StatusBadge({ status }: { status: TaskStatus }) {
  const style = statusStyles[status];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ring-1 ring-inset ${style.badge}`}
    >
      <span className={`size-1 rounded-full ${style.dot}`} />
      {style.label}
    </span>
  );
}

export default StatusBadge;
