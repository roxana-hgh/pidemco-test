import { CircleDashed, Factory } from "lucide-react";
import type { TaskStatus } from "@/types/tasks";
import type { TaskFilters as Filters } from "@/lib/filters";
import Select, { type SelectOption } from "@/components/ui/Select";
import { statusStyles } from "./StatusBadge";

type Props = {
  filters: Filters;
  workshops: string[];
  onChange: (filters: Filters) => void;
};

const statusOptions: SelectOption<TaskStatus>[] = (Object.keys(statusStyles) as TaskStatus[]).map((status) => ({
  value: status,
  label: statusStyles[status].label,
}));

/** Workshop and status filters. Both apply at once; the empty option means "all". */
function TaskFilters({ filters, workshops, onChange }: Props) {
  const workshopOptions = workshops.map((workshop) => ({ value: workshop, label: workshop }));

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Select
        id="filter-workshop"
        label="فیلتر کارگاه"
        icon={Factory}
        placeholder="همه‌ی کارگاه‌ها"
        options={workshopOptions}
        value={filters.workshop}
        onChange={(workshop) => onChange({ ...filters, workshop })}
      />

      <Select
        id="filter-status"
        label="فیلتر وضعیت"
        icon={CircleDashed}
        placeholder="همه‌ی وضعیت‌ها"
        options={statusOptions}
        value={filters.status}
        onChange={(status) => onChange({ ...filters, status })}
      />
    </div>
  );
}

export default TaskFilters;
