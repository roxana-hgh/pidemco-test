import Skeleton from "@/components/ui/Skeleton";

/** Same layout as ScheduleSummary, so nothing shifts when the data arrives. */
function ScheduleSummarySkeleton() {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-4 md:flex-row md:items-center md:justify-between">
      <div className="flex items-center gap-6 px-1">
        <MetricSkeleton />
        <span className="h-10 w-px bg-gray-200" />
        <MetricSkeleton />
      </div>

      <ul className="grid grid-cols-3 gap-2">
        {Array.from({ length: 3 }, (_, i) => (
          <li key={i} className="flex items-center gap-3 rounded-xl border border-gray-50 px-3 py-2.5">
            <Skeleton className="size-7 shrink-0 rounded-lg" />
            <div className="flex flex-col gap-1.5">
              <Skeleton className="h-5 w-6" />
              <Skeleton className="h-3 w-14" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MetricSkeleton() {
  return (
    <div className="flex items-center gap-3">
      <Skeleton className="size-8 rounded-lg" />
      <div className="flex flex-col gap-1.5">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-7 w-12" />
      </div>
    </div>
  );
}

export default ScheduleSummarySkeleton;
