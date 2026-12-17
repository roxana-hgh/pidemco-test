import { useId } from "react";
import type { LucideIcon } from "lucide-react";

export type SwitchButtonOption<T extends string> = { value: T; label: string; icon?: LucideIcon };

type Props<T extends string> = {
  label: string;
  value: T;
  options: SwitchButtonOption<T>[];
  onChange: (value: T) => void;
};

function SwitchButton<T extends string>({ label, value, options, onChange }: Props<T>) {
  const name = useId();

  return (
    <div role="radiogroup" aria-label={label} className="inline-flex h-8 items-center rounded-md bg-gray-100 p-0.5">
      {options.map(({ value: optionValue, label: optionLabel, icon: Icon }) => (
        <label
          key={optionValue}
          className="inline-flex h-7 cursor-pointer items-center gap-1.5 rounded px-2.5 text-sm text-gray-500 transition-colors select-none hover:text-gray-900 has-checked:bg-white has-checked:text-gray-900 has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-gray-900/10"
        >
          <input
            type="radio"
            name={name}
            value={optionValue}
            checked={optionValue === value}
            onChange={() => onChange(optionValue)}
            className="sr-only"
          />
          {Icon && <Icon aria-hidden className="size-4" />}
          {optionLabel}
        </label>
      ))}
    </div>
  );
}

export default SwitchButton;
