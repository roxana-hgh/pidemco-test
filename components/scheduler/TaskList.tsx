import { useMemo } from "react";
import type { Task } from "@/types/tasks";
import TaskItem from "./TaskItem";

type Props = {
  tasks: Task[];
};

/**
 * Columns are defined once here; the header and every row use `grid-cols-subgrid` to line up with them.
 * drag | id | name | workshop | status | dependencies | duration | time range | details
 */
export const taskListColumns =
  "grid grid-cols-[2rem_3.5rem_minmax(0,1.5fr)_minmax(0,1fr)_7rem_minmax(0,1fr)_3rem_minmax(0,1.5fr)_2.5rem] items-center gap-x-4";

function TaskList({ tasks }: Props) {
  const tasksById = useMemo(() => new Map(tasks.map((t) => [t.id, t])), [tasks]);

  return (
    <div className={taskListColumns}>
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
            <TaskItem key={task.id} task={task} tasksById={tasksById} />
          ))}
        </ol>
      )}
    </div>
  );
}

export default TaskList;
