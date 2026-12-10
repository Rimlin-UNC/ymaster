import { UserCircle2, LogIn } from "lucide-react";
import type { UserProfile } from "../data/users";

interface DashboardFabProps {
  onClick: () => void;
  user?: UserProfile | null;
}

export function DashboardFab({ onClick, user }: DashboardFabProps) {
  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : null;

  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full bg-[#1d1d1f] px-5 py-3 text-sm font-semibold text-white shadow-2xl shadow-black/30 hover:bg-[#0071e3] transition-all hover:translate-y-[-2px]"
      aria-label="Открыть личный кабинет"
    >
      <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white/15 text-white text-sm font-bold">
        {initials ? initials : <UserCircle2 className="w-5 h-5" />}
      </span>
      <span>Личный кабинет</span>
      {!user && <LogIn className="w-4 h-4 text-white/70" />}
    </button>
  );
}
