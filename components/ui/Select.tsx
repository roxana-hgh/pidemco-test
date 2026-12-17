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
 * The empty option maps to `null`. colored with the accent color while a value is selected.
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
          className={`pointer-events-none absolute inset-s-2 top-1/2 size-4 -translate-y-1/2 ${
            isActive ? "text-accent" : "text-gray-400"
          }`}
        />
      )}

      <select
        id={id}
        value={value ?? ""}
        // The only values the browser can return are the option values below, or "" for the placeholder.
        onChange={(e) => onChange((e.target.value || null) as T | null)}
        // `ui-select` turns on the customizable dropdown styles in globals.css, where supported.
        className={`ui-select h-8 min-w-36 cursor-pointer appearance-none rounded-md border pe-7 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900/10 ${
          Icon ? "ps-8" : "ps-2"
        } ${isActive ? "border-accent/30 bg-accent/8 font-medium text-accent hover:bg-accent/12" : "border-gray-200 bg-white text-gray-700 hover:bg-gray-100"}`}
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
        className={`ui-select-chevron pointer-events-none absolute inset-e-2 top-1/2 size-3.5 -translate-y-1/2 transition-[rotate] ${
          isActive ? "text-accent" : "text-gray-400"
        }`}
      />
    </div>
  );
}

export default Select;
