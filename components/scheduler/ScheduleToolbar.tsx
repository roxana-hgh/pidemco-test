import type { ReactNode } from "react";
import { RotateCcw } from "lucide-react";
import type { ScheduleView } from "./ViewSwitch";

type Props = {
  view: ScheduleView;
  canReset: boolean;
  onReset: () => void;
  /** Slot for the view switch and filter controls, shown next to the reset button. */
  children?: ReactNode;
};

/** Title of the schedule with its actions (view switch, filters, reset). */
function ScheduleToolbar({ view, canReset, onReset, children }: Props) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-semibold tracking-tight text-gray-900">برنامه‌ی تولید</h2>
        <p className="flex flex-wrap items-center gap-x-2 text-sm text-gray-500">
          {view === "list" ? (
            <>
              <span>ترتیب اجرا از بالا به پایین</span>
              <span className="text-gray-300">•</span>
              <span>برای جابه‌جایی، دستگیره‌ی هر ردیف را بکشید یا از کیبورد استفاده کنید</span>
            </>
          ) : (
            <>
              <span>اجرای پشت‌سرهم از ساعت ۰، بدون کار موازی</span>
              <span className="text-gray-300">•</span>
              <span>برای جابه‌جایی به نمای لیست بروید</span>
            </>
          )}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {children}
        <button
          type="button"
          onClick={onReset}
          disabled={!canReset}
          title={canReset ? undefined : "برنامه در حال حاضر در حالت اول است"}
          className="inline-flex h-8 items-center gap-1.5 rounded-md border border-gray-200 bg-white px-2.5 text-sm text-gray-700 transition-colors enabled:hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900/10 disabled:cursor-not-allowed disabled:text-gray-300"
        >
          <RotateCcw className="size-4" />
          بازگشت به حالت اول
        </button>
      </div>
    </div>
  );
}

export default ScheduleToolbar;
