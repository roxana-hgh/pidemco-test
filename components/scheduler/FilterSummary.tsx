import { ListFilter, Lock, X } from "lucide-react";

type Props = {
  visibleCount: number;
  totalCount: number;
  onClear: () => void;
};

/**
 * Shown while a filter is active: how many tasks are visible, a small "clear filters" action,
 * and why drag & drop is turned off.
 */
function FilterSummary({ visibleCount, totalCount, onClear }: Props) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-xl border border-gray-200 bg-gray-50/60 px-4 py-2.5 text-sm text-gray-600">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <ListFilter aria-hidden className="size-4 text-gray-400" />
        <p role="status">
          نمایش <span className="font-medium tabular-nums text-gray-900">{visibleCount}</span> از{" "}
          <span className="tabular-nums">{totalCount}</span> تسک
        </p>

        <span aria-hidden className="text-gray-300">
          •
        </span>

        <button
          type="button"
          onClick={onClear}
          className="-mx-1.5 inline-flex h-7 items-center gap-1 rounded-md px-1.5 text-xs font-medium text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900/15"
        >
          <X aria-hidden className="size-3.5" />
          پاک کردن فیلترها
        </button>
      </div>

      <p className="flex items-center gap-2 text-xs text-gray-500">
        <Lock aria-hidden className="size-3.5 shrink-0 text-gray-400" />
        جابه‌جایی غیرفعال است: با تسک‌های پنهان، جای دقیق تسک در برنامه‌ی کامل مشخص نیست. برای جابه‌جایی فیلترها را
        پاک کنید.
      </p>
    </div>
  );
}

export default FilterSummary;
