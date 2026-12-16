import Skeleton from "@/components/ui/Skeleton";
import { taskListColumns, taskListScroll } from "./taskListColumns";

function TaskListSkeleton() {
  return (
    <div className={taskListScroll}>
      <div className={`${taskListColumns} rounded-xl border border-gray-200 bg-white`} aria-busy="true" aria-label="در حال بارگذاری تسک‌ها">
        <div className="col-span-full grid grid-cols-subgrid border-b border-gray-200 px-4 py-3.5">
          <span />
          <Skeleton className="h-3 w-10" />
          <Skeleton className="h-3 w-16" />
          <DesktopOnly>
            <Skeleton className="h-3 w-12" />
          </DesktopOnly>
          <Skeleton className="h-3 w-12" />
          <Skeleton className="h-3 w-14" />
          <DesktopOnly>
            <Skeleton className="mx-auto h-3 w-8" />
          </DesktopOnly>
          <Skeleton className="mx-auto h-3 w-16" />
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
            {/* Name, with the workshop line under it on tablet (same as TaskItem). */}
            <span className="flex flex-col gap-1.5">
              <Skeleton className="h-4 w-3/4" />
              <TabletOnly>
                <Skeleton className="h-3 w-1/2" />
              </TabletOnly>
            </span>
            <DesktopOnly>
              <Skeleton className="h-4 w-2/3" />
            </DesktopOnly>
            <Skeleton className="h-6 w-20 rounded-full" />
            <Skeleton className="h-5 w-10" />
            <DesktopOnly>
              <Skeleton className="mx-auto h-4 w-6" />
            </DesktopOnly>
            {/* Time range, with the duration line under it on tablet. */}
            <span className="flex flex-col items-center gap-1.5">
              <Skeleton className="h-4 w-16" />
              <TabletOnly>
                <Skeleton className="h-3 w-10" />
              </TabletOnly>
            </span>
            <span className="flex size-8 items-center justify-center">
              <Skeleton className="size-4" />
            </span>
          </div>
        ))}

        <div className="col-span-full rounded-b-xl border-t border-gray-100 bg-gray-50/60 px-4 py-2.5">
          <Skeleton className="h-4 w-96 max-w-full" />
        </div>
      </div>
    </div>
  );
}

/** Visibility wrappers matching the task list's two layouts (see taskListColumns). */
function DesktopOnly({ children }: { children: React.ReactNode }) {
  return <span className="hidden lg:block">{children}</span>;
}

function TabletOnly({ children }: { children: React.ReactNode }) {
  return <span className="lg:hidden">{children}</span>;
}

export default TaskListSkeleton;
