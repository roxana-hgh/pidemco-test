import type { ReactNode } from "react";
import { RotateCcw } from "lucide-react";

type Props = {
  canReset: boolean;
  onReset: () => void;
  /** Slot for the filter controls, shown next to the reset button. */
  children?: ReactNode;
};

/** Title of the schedule table with its actions (filters + reset). */
function ScheduleToolbar({ canReset, onReset, children }: Props) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-semibold tracking-tight text-gray-900">برنامه‌ی تولید</h2>
        <p className="flex flex-wrap items-center gap-x-2 text-sm text-gray-500">
          <span>ترتیب اجرا از بالا به پایین</span>
          <span className="text-gray-300">•</span>
          <span>برای جابه‌جایی، دستگیره‌ی هر ردیف را بکشید یا از کیبورد استفاده کنید</span>
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {children}
        <button
          type="button"
          onClick={onReset}
          disabled={!canReset}
          title={canReset ? undefined : "برنامه در حال حاضر در حالت اول است"}
          className="inline-flex h-9 items-center gap-2 rounded-lg border border-gray-200 bg-white px-3.5 text-sm font-medium text-gray-900 transition-colors enabled:hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900/15 disabled:cursor-not-allowed disabled:text-gray-400"
        >
          <RotateCcw className="size-4" />
          بازگشت به حالت اول
        </button>
      </div>
    </div>
  );
}

export default ScheduleToolbar;
