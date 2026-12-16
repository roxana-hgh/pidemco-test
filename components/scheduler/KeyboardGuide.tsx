import { Keyboard } from "lucide-react";

const shortcuts: { keys: string[]; text: string }[] = [
  { keys: ["Tab"], text: "رفتن به دستگیره" },
  { keys: ["Space"], text: "برداشتن و رها کردن" },
  { keys: ["↑", "↓"], text: "جابه‌جایی" },
  { keys: ["Esc"], text: "لغو" },
];

/** One-line keyboard reordering hint, shown at the bottom of the task list. */
function KeyboardGuide() {
  return (
    <p className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-gray-400">
      <span className="flex items-center gap-1.5 text-gray-500">
        <Keyboard className="size-3.5" />
        کیبورد:
      </span>
      {shortcuts.map(({ keys, text }) => (
        <span key={text} className="flex items-center gap-1.5">
          <span className="flex gap-0.5" dir="ltr">
            {keys.map((key) => (
              <kbd
                key={key}
                className="rounded bg-gray-100 px-1.5 py-px font-mono text-[11px] text-gray-600"
              >
                {key}
              </kbd>
            ))}
          </span>
          {text}
        </span>
      ))}
    </p>
  );
}

export default KeyboardGuide;
