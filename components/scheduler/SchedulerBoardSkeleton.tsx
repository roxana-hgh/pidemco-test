import Skeleton from "@/components/ui/Skeleton";
import ScheduleSummarySkeleton from "./ScheduleSummarySkeleton";
import TaskListSkeleton from "./TaskListSkeleton";

/** Loading state for the whole board: mirrors SchedulerBoard's sections and spacing. */
function SchedulerBoardSkeleton() {
  return (
    <section className="flex flex-col gap-8" aria-busy="true" aria-label="در حال بارگذاری برنامه‌ی تولید">
      <ScheduleSummarySkeleton />

      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <div className="flex flex-col gap-2">
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-4 w-72" />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Skeleton className="h-9 w-40 rounded-lg" />
            <Skeleton className="h-9 w-40 rounded-lg" />
            <Skeleton className="h-9 w-40 rounded-lg" />
          </div>
        </div>
        <TaskListSkeleton />
      </div>
    </section>
  );
}

export default SchedulerBoardSkeleton;
