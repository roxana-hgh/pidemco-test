"use client";

import { X } from "lucide-react";
import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentProps,
  type MouseEvent,
  type ReactNode,
} from "react";

/**
 * A small shadcn-style drawer built on the native <dialog> element.
 * <dialog> gives us the top layer, focus trapping, Esc to close and focus return to the trigger for free.
 *
 * <Drawer>
 *   <DrawerTrigger>Open</DrawerTrigger>
 *   <DrawerContent side="left">
 *     <DrawerHeader><DrawerTitle>…</DrawerTitle></DrawerHeader>
 *     …
 *   </DrawerContent>
 * </Drawer>
 */

type DrawerContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  titleId: string;
};

const DrawerContext = createContext<DrawerContextValue | null>(null);

function useDrawer() {
  const ctx = useContext(DrawerContext);
  if (!ctx) throw new Error("Drawer components must be used inside <Drawer>.");
  return ctx;
}

export function Drawer({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const titleId = useId();

  return <DrawerContext value={{ open, setOpen, titleId }}>{children}</DrawerContext>;
}

export function DrawerTrigger({ onClick, type = "button", ...props }: ComponentProps<"button">) {
  const { open, setOpen } = useDrawer();
  return (
    <button
      type={type}
      aria-haspopup="dialog"
      aria-expanded={open}
      onClick={(e) => {
        onClick?.(e);
        setOpen(true);
      }}
      {...props}
    />
  );
}

export function DrawerClose({ onClick, type = "button", ...props }: ComponentProps<"button">) {
  const { setOpen } = useDrawer();
  return (
    <button
      type={type}
      onClick={(e) => {
        onClick?.(e);
        setOpen(false);
      }}
      {...props}
    />
  );
}

const sideStyles = {
  // Physical sides on purpose: the page is RTL, so logical `start`/`end` would flip them.
  left: "left-0 right-auto border-r -translate-x-full starting:open:-translate-x-full",
  right: "right-0 left-auto border-l translate-x-full starting:open:translate-x-full",
};

type DrawerContentProps = {
  children: ReactNode;
  side?: keyof typeof sideStyles;
  className?: string;
};

export function DrawerContent({ children, side = "left", className = "" }: DrawerContentProps) {
  const { open, setOpen, titleId } = useDrawer();
  const ref = useRef<HTMLDialogElement>(null);

  // Keep the native dialog in sync with React state.
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // The inner panel fills the dialog, so a click whose target is the dialog itself landed on the backdrop.
  const handleBackdropClick = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) setOpen(false);
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClick={handleBackdropClick}
      // Fires for Esc and for dialog.close(); keeps state in sync either way.
      onClose={() => setOpen(false)}
      className={`fixed inset-y-0 m-0 h-dvh max-h-none w-full max-w-md overflow-hidden border-gray-200 bg-white p-0 text-gray-900 shadow-xl
        transition-[translate,overlay,display] transition-discrete duration-300 ease-out open:translate-x-0
        backdrop:bg-black/0 backdrop:transition-[background-color,overlay,display] backdrop:transition-discrete backdrop:duration-300
        open:backdrop:bg-black/40 starting:open:backdrop:bg-black/0 ${sideStyles[side]} ${className}`}
    >
      <div className="relative flex h-full flex-col overflow-y-auto">
        <DrawerClose
          aria-label="بستن"
          className="absolute top-4 left-4 flex size-8 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-900"
        >
          <X className="size-4" />
        </DrawerClose>
        {children}
      </div>
    </dialog>
  );
}

export function DrawerHeader({ className = "", ...props }: ComponentProps<"div">) {
  return <div className={`flex flex-col gap-1 border-b border-gray-100 p-4 pl-14 ${className}`} {...props} />;
}

export function DrawerTitle({ className = "", ...props }: ComponentProps<"h2">) {
  const { titleId } = useDrawer();
  return <h2 id={titleId} className={`text-lg font-semibold text-gray-900 ${className}`} {...props} />;
}

export function DrawerDescription({ className = "", ...props }: ComponentProps<"p">) {
  return <p className={`text-sm text-gray-500 ${className}`} {...props} />;
}

export function DrawerBody({ className = "", ...props }: ComponentProps<"div">) {
  return <div className={`flex flex-1 flex-col gap-6 p-5 ${className}`} {...props} />;
}
