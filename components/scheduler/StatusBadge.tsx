import type { TaskStatus } from "@/types/tasks";

/** Flat, muted tag colors (Notion-like). */
export const statusStyles: Record<TaskStatus, { label: string; badge: string }> = {
  Completed: { label: "تکمیل‌شده", badge: "bg-[#dbeddb] text-[#1c3829]" },
  Ready: { label: "آماده", badge: "bg-[#d3e5ef] text-[#183347]" },
  Waiting: { label: "در انتظار", badge: "bg-[#fdecc8] text-[#402c1b]" },
};

function StatusBadge({ status }: { status: TaskStatus }) {
  const style = statusStyles[status];
  return (
    <span className={`inline-flex whitespace-nowrap rounded px-1.5 py-0.5 text-xs leading-4 ${style.badge}`}>
      {style.label}
    </span>
  );
}

export default StatusBadge;
