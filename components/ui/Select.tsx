import { ChevronDown, type LucideIcon } from "lucide-react";

export type SelectOption<T extends string> = { value: T; label: string };

type Props<T extends string> = {
  id: string;
  /** Accessible name, read by screen readers. */
  label: string;
  value: T | null;
  options: SelectOption<T>[];
  /** Text of the empty option (value `null`), e.g. "All". */
  placeholder: string;
  onChange: (value: T | null) => void;
  icon?: LucideIcon;
};

/**
 * Styled native `<select>`: keyboard, screen reader and touch support come from the browser.
 * The empty option maps to `null`. Highlighted while a value is selected.
 */
function Select<T extends string>({ id, label, value, options, placeholder, onChange, icon: Icon }: Props<T>) {
  const isActive = value !== null;

  return (
    <div className="relative">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>

      {Icon && (
        <Icon
          aria-hidden
          className={`pointer-events-none absolute inset-s-3 top-1/2 size-4 -translate-y-1/2 ${
            isActive ? "text-gray-900" : "text-gray-400"
          }`}
        />
      )}

      <select
        id={id}
        value={value ?? ""}
        // The only values the browser can return are the option values below, or "" for the placeholder.
        onChange={(e) => onChange((e.target.value || null) as T | null)}
        // `ui-select` turns on the customizable dropdown styles in globals.css, where supported.
        className={`ui-select h-9 min-w-40 cursor-pointer appearance-none rounded-lg border bg-white pe-9 text-sm transition-colors hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900/15 ${
          Icon ? "ps-9" : "ps-3"
        } ${isActive ? "border-gray-900 font-medium text-gray-900" : "border-gray-200 text-gray-600"}`}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <ChevronDown
        aria-hidden
        // Must stay right after the <select>: globals.css rotates it while the dropdown is open.
        className="ui-select-chevron pointer-events-none absolute inset-e-3 top-1/2 size-4 -translate-y-1/2 text-gray-400 transition-[rotate]"
      />
    </div>
  );
}

export default Select;
