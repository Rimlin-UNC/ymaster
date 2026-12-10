import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const navLinks = [
  { label: 'Панели', href: '#panels' },
  { label: 'Услуги', href: '#services' },
  { label: 'Проекты', href: '#projects' },
  { label: 'О нас', href: '#about' },
  { label: 'Блог', href: '#blog' },
  { label: 'Маркетплейс', href: '#marketplace' },
  { label: 'Личный кабинет', href: '#dashboard' },
  { label: 'Контакты', href: '#contacts' },
];

interface HeaderProps {
  onOpenBlog?: () => void;
  onOpenServices?: () => void;
  onOpenMarketplace?: () => void;
  onOpenDashboard?: () => void;
  userAvatar?: string | null;
  userAvatarImage?: string | null;
}

export function Header({ onOpenBlog, onOpenServices, onOpenMarketplace, onOpenDashboard, userAvatar, userAvatarImage }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'glass border-b border-white/20 shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-14 items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2 group">
              <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#FFA600] to-[#FFD060] shadow-md transition-transform group-hover:scale-110">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L3 7V17L12 22L21 17V7L12 2Z" fill="white" opacity="0.9"/>
                  <path d="M12 6L8 8.5V13.5L12 16L16 13.5V8.5L12 6Z" fill="#FFA600"/>
                  <path d="M12 8L10 9.2V12.8L12 14L14 12.8V9.2L12 8Z" fill="white"/>
                </svg>
              </div>
              <span className="text-lg font-semibold tracking-tight">
                Я<span className="text-[#FFA600]">мастер</span>
              </span>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                link.href === '#blog' && onOpenBlog ? (
                  <button
                    key={link.href}
                    onClick={onOpenBlog}
                    className="text-xs font-medium text-[#1d1d1f]/70 hover:text-[#FFA600] transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                ) : link.href === '#services' && onOpenServices ? (
                  <button
                    key={link.href}
                    onClick={onOpenServices}
                    className="text-xs font-medium text-[#1d1d1f]/70 hover:text-[#FFA600] transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                ) : link.href === '#marketplace' && onOpenMarketplace ? (
                  <button
                    key={link.href}
                    onClick={onOpenMarketplace}
                    className="text-xs font-medium text-[#1d1d1f]/70 hover:text-[#FFA600] transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                ) : link.href === '#dashboard' && onOpenDashboard ? (
                  <button
                    key={link.href}
                    onClick={onOpenDashboard}
                    className="inline-flex items-center gap-2 text-xs font-medium text-[#1d1d1f]/70 hover:text-[#FFA600] transition-colors duration-200"
                  >
                    {userAvatarImage ? (
                      <img
                        src={userAvatarImage}
                        alt="Аватар"
                        className="w-6 h-6 rounded-full object-cover"
                      />
                    ) : userAvatar ? (
                      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#FFA600]/10 text-[#FFA600] text-xs font-semibold">
                        {userAvatar}
                      </span>
                    ) : (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#f5f5f7] text-[#86868b] text-xs font-semibold">
                        КБ
                      </span>
                    )}
                    {link.label}
                  </button>
                ) : (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-xs font-medium text-[#1d1d1f]/70 hover:text-[#FFA600] transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                )
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-3">
              <a href="tel:+79991234567" className="flex items-center gap-1.5 text-xs font-medium text-[#1d1d1f]/70 hover:text-[#FFA600] transition-colors">
                <Phone className="w-3.5 h-3.5" />
                +7 (999) 123-45-67
              </a>
              <a
                href="#calculator"
                className="inline-flex items-center justify-center rounded-full bg-[#FFA600] px-4 py-1.5 text-xs font-medium text-white hover:bg-[#E69500] transition-colors shadow-sm"
              >
                Рассчитать стоимость
              </a>
            </div>

            {/* Mobile burger */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-black/5 transition-colors"
            >
              {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-300 md:hidden ${
          isMobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setIsMobileOpen(false)} />
        <div
          className={`absolute top-14 left-0 right-0 bg-white/95 backdrop-blur-xl border-b border-gray-200/50 shadow-xl transition-transform duration-300 ${
            isMobileOpen ? 'translate-y-0' : '-translate-y-full'
          }`}
        >
          <nav className="px-6 py-4 space-y-1">
            {navLinks.map((link) => (
              link.href === '#blog' && onOpenBlog ? (
                <button
                  key={link.href}
                  onClick={() => { setIsMobileOpen(false); onOpenBlog(); }}
                  className="block w-full text-left py-3 text-base font-medium text-[#1d1d1f] hover:text-[#FFA600] transition-colors border-b border-gray-100 last:border-0"
                >
                  {link.label}
                </button>
              ) : link.href === '#services' && onOpenServices ? (
                <button
                  key={link.href}
                  onClick={() => { setIsMobileOpen(false); onOpenServices(); }}
                  className="block w-full text-left py-3 text-base font-medium text-[#1d1d1f] hover:text-[#FFA600] transition-colors border-b border-gray-100 last:border-0"
                >
                  {link.label}
                </button>
              ) : link.href === '#marketplace' && onOpenMarketplace ? (
                <button
                  key={link.href}
                  onClick={() => { setIsMobileOpen(false); onOpenMarketplace(); }}
                  className="block w-full text-left py-3 text-base font-medium text-[#1d1d1f] hover:text-[#FFA600] transition-colors border-b border-gray-100 last:border-0"
                >
                  {link.label}
                </button>
              ) : link.href === '#dashboard' && onOpenDashboard ? (
                <button
                  key={link.href}
                  onClick={() => {
                    setIsMobileOpen(false);
                    onOpenDashboard();
                  }}
                  className="flex items-center gap-3 w-full text-left py-3 text-base font-semibold text-[#1d1d1f] hover:text-[#FFA600] transition-colors border-b border-gray-100 last:border-0"
                >
                  {userAvatarImage ? (
                    <img
                      src={userAvatarImage}
                      alt="Аватар"
                      className="w-9 h-9 rounded-full object-cover"
                    />
                  ) : (
                    <span className="flex items-center justify-center w-9 h-9 rounded-full bg-[#f5f5f7] text-[#86868b] text-sm font-semibold">
                      {userAvatar || 'КБ'}
                    </span>
                  )}
                  {link.label}
                </button>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileOpen(false)}
                  className="block py-3 text-base font-medium text-[#1d1d1f] hover:text-[#FFA600] transition-colors border-b border-gray-100 last:border-0"
                >
                  {link.label}
                </a>
              )
            ))}
            <div className="pt-4 space-y-3">
              <a href="tel:+79991234567" className="flex items-center gap-2 text-sm font-medium text-[#FFA600]">
                <Phone className="w-4 h-4" />
                +7 (999) 123-45-67
              </a>
              <a
                href="#calculator"
                onClick={() => setIsMobileOpen(false)}
                className="block w-full text-center rounded-full bg-[#FFA600] px-5 py-3 text-sm font-medium text-white"
              >
                Рассчитать стоимость
              </a>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}
