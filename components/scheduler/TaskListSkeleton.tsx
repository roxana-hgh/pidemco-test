import Skeleton from "@/components/ui/Skeleton";
import { taskListColumns } from "./taskListColumns";

function TaskListSkeleton() {
  return (
    <div className={`${taskListColumns} rounded-xl border border-gray-200 bg-white`} aria-busy="true" aria-label="در حال بارگذاری تسک‌ها">
      <div className="col-span-full grid grid-cols-subgrid border-b border-gray-200 px-4 py-3.5">
        <span />
        {Array.from({ length: 7 }, (_, i) => (
          <Skeleton key={i} className="h-3 w-12" />
        ))}
        <span />
      </div>

      {Array.from({ length: 10 }, (_, i) => (
        <div
          key={i}
          className="col-span-full grid grid-cols-subgrid items-center border-b border-gray-100 px-4 py-2.5 last:border-b-0"
        >
          <span className="flex size-8 items-center justify-center">
            <Skeleton className="size-4" />
          </span>
          <Skeleton className="h-3 w-8" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-6 w-20 rounded-full" />
          <Skeleton className="h-5 w-10" />
          <Skeleton className="mx-auto h-4 w-6" />
          <Skeleton className="mx-auto h-4 w-16" />
          <span className="flex size-8 items-center justify-center">
            <Skeleton className="size-4" />
          </span>
        </div>
      ))}

      <div className="col-span-full rounded-b-xl border-t border-gray-100 bg-gray-50/60 px-4 py-2.5">
        <Skeleton className="h-4 w-96 max-w-full" />
      </div>
    </div>
  );
}

export default TaskListSkeleton;
