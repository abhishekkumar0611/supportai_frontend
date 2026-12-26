import { Menu, CircleUserRound } from "lucide-react";

interface HeaderProps {
  title: string;
  onMenuClick: () => void;
}

export default function Header({
  title,
  onMenuClick,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          aria-label="Open sidebar"
          className="rounded-lg p-2 lg:hidden"
        >
          <Menu size={22} />
        </button>

        <h2 className="text-lg font-semibold text-slate-800">
          {title}
        </h2>
      </div>

      <CircleUserRound
        size={32}
        className="text-slate-500"
      />
    </header>
  );
}