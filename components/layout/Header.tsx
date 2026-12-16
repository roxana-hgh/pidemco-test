import { Factory } from "lucide-react";

type HeaderProps = {
  title: string;
  subtitle?: string;
};

/** App bar: logo mark, title and a small tag noting the data is local. Sticks to the top while scrolling. */
export default function Header({ title, subtitle }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-gray-200 bg-white/80 px-4 backdrop-blur-md sm:px-6">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-gray-900 text-white shadow-sm ring-1 ring-gray-900/10">
            <Factory aria-hidden className="size-4.5" strokeWidth={1.75} />
          </span>
          <div className="flex flex-col gap-0.5">
            <h1 className="text-[15px] font-semibold leading-tight tracking-tight text-gray-900">{title}</h1>
            {subtitle && <p className="text-xs leading-tight text-gray-500">{subtitle}</p>}
          </div>
        </div>

        <span className="hidden items-center gap-1.5 rounded-full bg-gray-100 px-2.5 py-1 text-xs text-gray-600 sm:inline-flex">
          <span aria-hidden className="size-1.5 rounded-full bg-[#4dab9a]" />
         آزمون عملی پیدمکو
        </span>
      </div>
    </header>
  );
}
