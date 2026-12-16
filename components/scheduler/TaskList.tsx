import type { Task, TaskId } from "@/types/tasks";
import type { TaskTiming } from "@/lib/timing";
import TaskItem from "./TaskItem";

type Props = {
  order: TaskId[];
  tasksById: Map<TaskId, Task>;
  timings: Map<TaskId, TaskTiming>;
};

/**
 * Columns are defined once here; the header and every row use `grid-cols-subgrid` to line up with them.
 * drag | id | name | workshop | status | dependencies | duration | time range | details
 */
export const taskListColumns =
  "grid grid-cols-[2rem_3.5rem_minmax(0,1.5fr)_minmax(0,1fr)_7rem_minmax(0,1fr)_3rem_minmax(0,1.5fr)_2.5rem] items-center gap-x-4";

function TaskList({ order, tasksById, timings }: Props) {
  const tasks = order.flatMap((id) => tasksById.get(id) ?? []);

  return (
    <div className={` ${taskListColumns} mt-5`}>
      <div className="col-span-full grid grid-cols-subgrid border-b border-gray-200 px-4 pb-2.5 text-xs font-medium text-gray-500">
        <span />
        <span>شناسه</span>
        <span>نام تسک</span>
        <span>کارگاه</span>
        <span>وضعیت</span>
        <span>پیش‌نیازها</span>
        <span className="text-center">مدت</span>
        <span className="text-center">بازه زمانی</span>
        <span />
      </div>

      {tasks.length === 0 ? (
        <p className="col-span-full p-6 text-center text-sm text-gray-500">تسکی برای نمایش وجود ندارد.</p>
      ) : (
        <ol className="col-span-full grid grid-cols-subgrid">
          {tasks.map((task) => (
            <TaskItem key={task.id} task={task} timing={timings.get(task.id)} tasksById={tasksById} />
          ))}
        </ol>
      )}
    </div>
  );
}

export default TaskList;
