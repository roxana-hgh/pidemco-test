import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import { SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from "@dnd-kit/sortable";
import type { Task, TaskId } from "@/types/tasks";
import type { TaskTiming } from "@/lib/timing";
import { createAnnouncements, screenReaderInstructions } from "./dndAccessibility";
import KeyboardGuide from "./KeyboardGuide";
import TaskItem from "./TaskItem";
import { taskListColumns, taskListScroll } from "./taskListColumns";

type Props = {
  /** The full schedule order. */
  order: TaskId[];
  /** IDs to render, in schedule order (the filtered view of `order`). */
  visibleIds: TaskId[];
  tasksById: Map<TaskId, Task>;
  timings: Map<TaskId, TaskTiming>;
  /** True while filters hide tasks: dragging is turned off, since the drop position would be ambiguous. */
  dragDisabled: boolean;
  /** Called when a task is dropped on another one. The parent validates and commits the move. */
  onMove: (activeId: TaskId, overId: TaskId) => void;
};

function TaskList({ order, visibleIds, tasksById, timings, dragDisabled, onMove }: Props) {
  const tasks = visibleIds.flatMap((id) => tasksById.get(id) ?? []);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const accessibility = { announcements: createAnnouncements(order, tasksById), screenReaderInstructions };

  function handleDragEnd({ active, over }: DragEndEvent) {
    // Guard in logic too, not only in the UI.
    if (dragDisabled || !over || active.id === over.id) return;
    onMove(active.id as TaskId, over.id as TaskId);
  }

  return (
    <div className={taskListScroll}>
      <div className={`${taskListColumns} rounded-xl border border-gray-200 bg-white`}>
        <div className="col-span-full grid grid-cols-subgrid border-b border-gray-200 px-4 py-3 text-sm font-medium text-gray-600">
          <span />
          <span>شناسه</span>
          <span>
            نام تسک<span className="lg:hidden"> / کارگاه</span>
          </span>
          <span className="hidden lg:block">کارگاه</span>
          <span>وضعیت</span>
          <span>پیش‌نیازها</span>
          <span className="hidden text-center lg:block">مدت</span>
          <span className="text-center">بازه زمانی</span>
          <span />
        </div>

        {tasks.length === 0 ? (
          <p className="col-span-full p-6 text-center text-sm text-gray-500">هیچ تسکی با این فیلترها پیدا نشد.</p>
        ) : (
          // A fixed `id` keeps dnd-kit's generated aria IDs identical on server and client (no hydration mismatch).
          <DndContext
            id="schedule-dnd"
            sensors={sensors}
            collisionDetection={closestCenter}
            accessibility={accessibility}
            onDragEnd={handleDragEnd}
          >
            <SortableContext items={visibleIds} strategy={verticalListSortingStrategy} disabled={dragDisabled}>
              <ol className="col-span-full grid grid-cols-subgrid">
                {tasks.map((task) => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    timing={timings.get(task.id)}
                    tasksById={tasksById}
                    dragDisabled={dragDisabled}
                  />
                ))}
              </ol>
            </SortableContext>
          </DndContext>
        )}

        <div className="col-span-full rounded-b-xl border-t border-gray-100 bg-gray-50/60 px-4 py-2.5">
          <KeyboardGuide />
        </div>
      </div>
    </div>
  );
}

export default TaskList;
