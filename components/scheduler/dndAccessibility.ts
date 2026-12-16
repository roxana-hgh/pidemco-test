import type { Announcements, ScreenReaderInstructions, UniqueIdentifier } from "@dnd-kit/core";
import type { Task, TaskId } from "@/types/tasks";

/** Read by screen readers on the drag handle (linked by dnd-kit through aria-describedby). */
export const screenReaderInstructions: ScreenReaderInstructions = {
  draggable:
    "برای برداشتن تسک، Space یا Enter را بزنید. با فلش بالا و پایین جابه‌جا کنید و برای رها کردن دوباره Space یا Enter را بزنید. با Escape لغو می‌شود.",
};

/** Persian live-region announcements that name the task and its position, instead of dnd-kit's default English IDs. */
export function createAnnouncements(order: TaskId[], tasksById: Map<TaskId, Task>): Announcements {
  const name = (id: UniqueIdentifier) => tasksById.get(id as TaskId)?.name ?? String(id);
  const position = (id: UniqueIdentifier) => order.indexOf(id as TaskId) + 1;

  return {
    onDragStart: ({ active }) => `«${name(active.id)}» در جایگاه ${position(active.id)} از ${order.length} برداشته شد.`,
    onDragOver: ({ active, over }) =>
      over ? `«${name(active.id)}» روی جایگاه ${position(over.id)} قرار گرفت.` : `«${name(active.id)}» روی هیچ جایگاهی نیست.`,
    onDragEnd: ({ active, over }) =>
      over ? `«${name(active.id)}» در جایگاه ${position(over.id)} رها شد.` : `«${name(active.id)}» رها شد.`,
    onDragCancel: ({ active }) => `جابه‌جایی لغو شد. «${name(active.id)}» به جای قبلی برگشت.`,
  };
}
