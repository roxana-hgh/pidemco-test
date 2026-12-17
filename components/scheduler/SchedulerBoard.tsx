"use client";

import { use, useMemo, useState } from "react";
import { browser } from "react-dom";
import type { Task } from "@/types/tasks";
import { countByStatus } from "@/lib/status";
import { computeTimings } from "@/lib/timing";
import { EMPTY_FILTERS, filterOrder, getWorkshops, hasActiveFilters, type TaskFilters as Filters } from "@/lib/filters";
import { useScheduleOrder } from "@/hooks/useScheduleOrder";
import Alert from "@/components/ui/Alert";
import FilterSummary from "./FilterSummary";
import ScheduleSummary from "./ScheduleSummary";
import ScheduleTimeline from "./ScheduleTimeline";
import ScheduleToolbar from "./ScheduleToolbar";
import TaskFilters from "./TaskFilters";
import TaskList from "./TaskList";
import ViewSwitch, { type ScheduleView } from "./ViewSwitch";

type Props = {
  tasks: Task[];
};

/** Browser-only: the schedule order is restored from localStorage, so the server renders the Suspense fallback instead. */
function SchedulerBoard({ tasks }: Props) {
  use(browser("The saved schedule order is stored in localStorage."));

  const tasksById = useMemo(() => new Map(tasks.map((t) => [t.id, t])), [tasks]);
  const workshops = useMemo(() => getWorkshops(tasks), [tasks]);
  const { order, error, isReordered, moveTask, reset, dismissError } = useScheduleOrder(tasks, tasksById);
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);
  const [view, setView] = useState<ScheduleView>("list");

  // Always computed from the full order, never from a filtered view.
  const timings = useMemo(() => computeTimings(order, tasksById), [order, tasksById]);
  const statusCounts = useMemo(() => countByStatus(tasks), [tasks]);

  // Derived view: what the list shows. The stored order is never filtered.
  const visibleIds = useMemo(() => filterOrder(order, tasksById, filters), [order, tasksById, filters]);
  const isFiltered = hasActiveFilters(filters);

  /** Reset restores the initial order and clears every filter. */
  function handleReset() {
    reset();
    setFilters(EMPTY_FILTERS);
  }

  return (
    <section className="flex flex-col gap-8">
      <ScheduleSummary taskCount={order.length} totalHours={timings.total} statusCounts={statusCounts} />

      <div className="flex flex-col gap-4">
        <ScheduleToolbar view={view} canReset={isReordered || isFiltered} onReset={handleReset}>
          <ViewSwitch value={view} onChange={setView} />
          <TaskFilters filters={filters} workshops={workshops} onChange={setFilters} />
        </ScheduleToolbar>
        {isFiltered && (
          <FilterSummary
            view={view}
            visibleCount={visibleIds.length}
            totalCount={order.length}
            onClear={() => setFilters(EMPTY_FILTERS)}
          />
        )}
        {view === "list" ? (
          <>
            {error && <Alert title="جابه‌جایی انجام نشد" message={error} onDismiss={dismissError} />}
            <TaskList
              order={order}
              visibleIds={visibleIds}
              tasksById={tasksById}
              timings={timings.byId}
              dragDisabled={isFiltered}
              onMove={moveTask}
            />
          </>
        ) : (
          <ScheduleTimeline
            order={order}
            visibleIds={visibleIds}
            tasksById={tasksById}
            timings={timings.byId}
            totalHours={timings.total}
          />
        )}
      </div>
    </section>
  );
}

export default SchedulerBoard;
