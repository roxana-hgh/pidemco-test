"use client";

import { SquareArrowOutUpRight } from "lucide-react";
import { Drawer, DrawerBody, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/Drawer";
import { getDependents, getPrerequisites } from "@/lib/dependencies";
import type { Task, TaskId } from "@/types/tasks";
import StatusBadge from "./StatusBadge";

type Props = {
  task: Task;
  /** Every task in the schedule (never a filtered list), so names and dependents resolve correctly. */
  tasksById: Map<TaskId, Task>;
};

function TaskDetails({ task, tasksById }: Props) {
  const prerequisites = getPrerequisites(task, tasksById);
  const dependents = getDependents(task.id, tasksById);

  return (
    <Drawer>
      <DrawerTrigger
        aria-label={`جزئیات ${task.name}`}
        className="flex size-8 items-center justify-center rounded-md text-gray-400 group-hover:text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900"
      >
        <SquareArrowOutUpRight className="size-4" />
      </DrawerTrigger>

      <DrawerContent side="left">
        <DrawerHeader>
          <DrawerTitle className="flex items-center gap-2">
            {task.name}
            <span className="font-mono text-xs font-normal tabular-nums text-gray-400" dir="ltr">
              #{task.id}
            </span>
          </DrawerTitle>
          <DrawerDescription>جزئیات تسک و وابستگی‌های آن</DrawerDescription>
        </DrawerHeader>

        <DrawerBody>
          <dl className="grid grid-cols-3 gap-3">
            <InfoCell label="کارگاه">{task.workshop}</InfoCell>
            <InfoCell label="مدت زمان">
              <span className="font-mono tabular-nums" dir="ltr">
                {task.duration}h
              </span>
            </InfoCell>
            <InfoCell label="وضعیت">
              <StatusBadge status={task.status} />
            </InfoCell>
          </dl>

          <TaskLinkList title="پیش‌نیازها" hint="باید قبل از این تسک انجام شوند" tasks={prerequisites} empty="این تسک پیش‌نیازی ندارد." />
          <TaskLinkList title="تسک‌های وابسته" hint="بعد از این تسک انجام می‌شوند" tasks={dependents} empty="هیچ تسکی به این تسک وابسته نیست." />
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
}

function InfoCell({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5 rounded-lg bg-gray-50 p-3">
      <dt className="text-xs text-gray-500">{label}</dt>
      <dd className="text-sm font-medium text-gray-900">{children}</dd>
    </div>
  );
}

function TaskLinkList({ title, hint, tasks, empty }: { title: string; hint: string; tasks: Task[]; empty: string }) {
  return (
    <section className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="text-sm font-semibold text-gray-900">
          {title} <span className="font-normal text-gray-400">({tasks.length})</span>
        </h3>
        <span className="text-xs text-gray-400">{hint}</span>
      </div>

      {tasks.length === 0 ? (
        <p className="rounded-lg border border-dashed border-gray-200 p-3 text-center text-sm text-gray-400">{empty}</p>
      ) : (
        <ul className="flex flex-col divide-y divide-gray-100 rounded-lg border border-gray-200">
          {tasks.map((t) => (
            <li key={t.id} className="flex items-center gap-3 px-3 py-2.5">
              <span className="font-mono text-xs tabular-nums text-gray-400" dir="ltr">
                #{t.id}
              </span>
              <span className="flex-1 truncate text-sm text-gray-900">{t.name}</span>
              <StatusBadge status={t.status} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default TaskDetails;
