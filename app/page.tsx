import SchedulerBoard from "@/components/scheduler/SchedulerBoard";
import { getTasks } from "@/lib/api";

export default async function Home() {
  const tasks = await getTasks();

  return (
    <div className="mx-auto w-full max-w-7xl py-6">
      <SchedulerBoard tasks={tasks} />
    </div>
  );
}
