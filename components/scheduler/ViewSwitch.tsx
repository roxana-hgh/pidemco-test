import { ChartGantt, ListOrdered } from "lucide-react";
import SwitchButton, { type SwitchButtonOption } from "@/components/ui/SwitchButton";

export type ScheduleView = "list" | "timeline";

type Props = {
  value: ScheduleView;
  onChange: (view: ScheduleView) => void;
};

const views: SwitchButtonOption<ScheduleView>[] = [
  { value: "list", label: "لیست", icon: ListOrdered },
  { value: "timeline", label: "خط زمانی", icon: ChartGantt },
];

/** Switch between the task list and the timeline. Both show the same schedule. */
function ViewSwitch({ value, onChange }: Props) {
  return <SwitchButton label="نوع نمایش" value={value} options={views} onChange={onChange} />;
}

export default ViewSwitch;
