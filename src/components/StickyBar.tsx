import { useState, useEffect } from 'react';
import { Phone, Calculator } from 'lucide-react';

export function StickyBar() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 md:hidden transition-all duration-300 ${
        isVisible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="glass-dark border-t border-white/10 px-4 py-3">
        <div className="flex gap-3">
          <a
            href="tel:+79991234567"
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-white/10 py-3 text-sm font-medium text-white"
          >
            <Phone className="w-4 h-4" />
            Позвонить
          </a>
          <a
            href="#calculator"
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#0071e3] py-3 text-sm font-medium text-white shadow-lg shadow-[#0071e3]/30"
          >
            <Calculator className="w-4 h-4" />
            Расчёт
          </a>
        </div>
      </div>
    </div>
  );
}
