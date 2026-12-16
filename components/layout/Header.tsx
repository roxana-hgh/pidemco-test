type HeaderProps = { title: string };

export default function Header({ title }: HeaderProps) {
  return (
    <header className="border-b border-gray-300 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <h1 className="text-xl font-bold">{title}</h1>
      </div>
    </header>
  );
}