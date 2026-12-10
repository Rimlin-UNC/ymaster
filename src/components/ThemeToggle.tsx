import { Home, Calculator } from 'lucide-react';

interface ThemeToggleProps {
  isDark: boolean;
  onToggle: () => void;
}

export function ThemeToggle({ isDark, onToggle }: ThemeToggleProps) {
  return (
    <button
      onClick={onToggle}
      className={`fixed top-[72px] right-4 z-50 flex items-center gap-2 rounded-2xl px-3 py-2.5 transition-all duration-500 shadow-lg hover:scale-105 hover:shadow-xl ${
        isDark
          ? 'bg-[#0a0a0a] border border-[#2a2a2a] text-[#00c7ff] shadow-[#00c7ff]/10 hover:shadow-[#00c7ff]/20'
          : 'bg-white border border-gray-200 text-[#1d1d1f] shadow-black/5 hover:shadow-black/10'
      }`}
      title={isDark ? 'Основная тема' : 'Тема калькулятора'}
      aria-label="Переключить тему"
    >
      <div className="relative w-5 h-5">
        <Home
          className={`w-5 h-5 absolute inset-0 transition-all duration-500 ${
            isDark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'
          }`}
        />
        <Calculator
          className={`w-5 h-5 absolute inset-0 transition-all duration-500 ${
            isDark ? 'opacity-0 rotate-90 scale-50' : 'opacity-100 rotate-0 scale-100'
          }`}
        />
      </div>
      <span className="text-[10px] font-semibold uppercase tracking-wider whitespace-nowrap">
        {isDark ? 'Сайт' : 'Pro'}
      </span>
    </button>
  );
}
