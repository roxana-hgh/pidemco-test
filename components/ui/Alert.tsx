import { useEffect } from "react";
import { CircleAlert, X } from "lucide-react";

type Props = {
  message: string;
  /** Called by the close button and after `autoHideMs`. Keep it stable (useCallback) so the timer is not restarted on every render. */
  onDismiss: () => void;
  autoHideMs?: number;
};

/** Inline error message with a dismiss button. Hides itself after `autoHideMs` (5s by default). */
function Alert({ message, onDismiss, autoHideMs = 5000 }: Props) {
  useEffect(() => {
    const timer = setTimeout(onDismiss, autoHideMs);
    return () => clearTimeout(timer);
  }, [message, onDismiss, autoHideMs]);

  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
    >
      <CircleAlert className="mt-0.5 size-4 shrink-0 text-red-500" />
      <p className="flex-1">{message}</p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="بستن پیام"
        className="-m-1 rounded-md p-1 text-red-400 transition-colors hover:bg-red-100 hover:text-red-600"
      >
        <X className="size-4" />
      </button>
    </div>
  );
}

export default Alert;
