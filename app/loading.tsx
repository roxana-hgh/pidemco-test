import TaskListSkeleton from "@/components/scheduler/TaskListSkeleton";

export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-7xl py-6">
      <TaskListSkeleton />
    </div>
  );
}
