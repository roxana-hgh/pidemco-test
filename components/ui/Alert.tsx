import { useEffect } from "react";
import { CircleAlert, X } from "lucide-react";

type Props = {
  message: string;
  /** Optional heading shown above the message. */
  title?: string;
  /** Called by the close button and after `autoHideMs`. Keep it stable (useCallback) so the timer is not restarted on every render. */
  onDismiss: () => void;
  autoHideMs?: number;
};

/**
 * Error toast fixed to the bottom of the viewport, so it stays visible wherever the list is scrolled
 * and does not shift the layout. Has a dismiss button and hides itself after `autoHideMs` (5s by default);
 * the bar along its bottom edge shows the time left.
 */
function Alert({ message, title, onDismiss, autoHideMs = 5000 }: Props) {
  useEffect(() => {
    const timer = setTimeout(onDismiss, autoHideMs);
    return () => clearTimeout(timer);
  }, [message, onDismiss, autoHideMs]);

  return (
    <div
      role="alert"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-md overflow-hidden rounded-lg border border-red-300 bg-red-100 text-red-900 shadow-lg shadow-red-900/10 ring-1 ring-red-900/5 motion-safe:animate-toast-in"
    >
      <div className="flex items-start gap-2.5 px-3 py-2.5">
        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-red-600 text-white shadow-sm shadow-red-600/30">
          <CircleAlert className="size-4" />
        </span>
        <div className="flex-1">
          {title && <p className="text-sm leading-5 font-semibold text-red-950">{title}</p>}
          <p className="text-sm leading-5 text-red-900">{message}</p>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="بستن پیام"
          className="-m-1 rounded-md p-1 text-red-500 transition-colors hover:bg-red-200 hover:text-red-700"
        >
          <X className="size-4" />
        </button>
      </div>
      {/* Time left before auto-hide. Keyed on the message so it restarts together with the timer. */}
      <div
        key={message}
        aria-hidden
        className="h-0.5 origin-right animate-toast-timer bg-red-500 motion-reduce:hidden"
        style={{ animationDuration: `${autoHideMs}ms` }}
      />
    </div>
  );
}

export default Alert;
