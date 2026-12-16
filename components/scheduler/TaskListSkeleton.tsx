import { taskListColumns } from "./taskListColumns";

const bar = "animate-pulse rounded bg-gray-100";

function TaskListSkeleton() {
  return (
    <div className={`${taskListColumns} rounded-xl border border-gray-200 bg-white`} aria-busy="true" aria-label="در حال بارگذاری تسک‌ها">
      <div className="col-span-full grid grid-cols-subgrid border-b border-gray-200 px-4 py-3.5">
        <span />
        {Array.from({ length: 7 }, (_, i) => (
          <span key={i} className={`h-3 w-12 ${bar}`} />
        ))}
        <span />
      </div>

      {Array.from({ length: 10 }, (_, i) => (
        <div
          key={i}
          className="col-span-full grid grid-cols-subgrid items-center border-b border-gray-100 px-4 py-2.5 last:border-b-0"
        >
          <span className="flex size-8 items-center justify-center">
            <span className={`size-4 ${bar}`} />
          </span>
          <span className={`h-3 w-8 ${bar}`} />
          <span className={`h-4 w-3/4 ${bar}`} />
          <span className={`h-4 w-2/3 ${bar}`} />
          <span className={`h-6 w-20 rounded-full ${bar}`} />
          <span className={`h-5 w-10 ${bar}`} />
          <span className={`mx-auto h-4 w-6 ${bar}`} />
          <span className={`mx-auto h-4 w-16 ${bar}`} />
          <span className="flex size-8 items-center justify-center">
            <span className={`size-4 ${bar}`} />
          </span>
        </div>
      ))}
    </div>
  );
}

export default TaskListSkeleton;
