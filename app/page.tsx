import { Suspense } from "react";
import SchedulerBoard from "@/components/scheduler/SchedulerBoard";
import SchedulerBoardSkeleton from "@/components/scheduler/SchedulerBoardSkeleton";
import { getTasks } from "@/lib/api";

export default async function Home() {
  const tasks = await getTasks();

  return (
    <div className="mx-auto w-full max-w-7xl py-6">
      {/* SchedulerBoard renders only in the browser; until then the same skeleton as loading.tsx is shown. */}
      <Suspense fallback={<SchedulerBoardSkeleton />}>
        <SchedulerBoard tasks={tasks} />
      </Suspense>
    </div>
  );
}
