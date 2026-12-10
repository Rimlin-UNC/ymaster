import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { faqItems } from '../data/content';
import { ChevronDown } from 'lucide-react';

export function FAQ() {
  const { ref, isVisible } = useScrollReveal(0.1);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-[#fbfbfd]">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-sm font-semibold text-[#FFA600] uppercase tracking-wider mb-3">FAQ</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Частые <span className="gradient-text-blue">вопросы</span>
          </h2>
          <p className="text-lg text-[#86868b]">
            Ответы на самые популярные вопросы о строительстве из СИП-панелей
          </p>
        </div>

        <div className="space-y-3">
          {faqItems.map((item, i) => (
            <FAQItem
              key={i}
              item={item}
              index={i}
              isOpen={openIndex === i}
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQItem({
  item,
  index,
  isOpen,
  onClick,
}: {
  item: typeof faqItems[0];
  index: number;
  isOpen: boolean;
  onClick: () => void;
}) {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <div
      ref={ref}
      className={`rounded-2xl overflow-hidden transition-all duration-700 ${
        isOpen ? 'bg-white shadow-lg border border-gray-100' : 'bg-white/50 border border-gray-100/50 hover:bg-white hover:shadow-md'
      } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${index * 0.05}s` }}
    >
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between p-5 text-left"
      >
        <span className={`font-semibold pr-4 transition-colors ${isOpen ? 'text-[#FFA600]' : 'text-[#1d1d1f]'}`}>
          {item.question}
        </span>
        <ChevronDown
          className={`w-5 h-5 flex-shrink-0 text-[#86868b] transition-transform duration-300 ${
            isOpen ? 'rotate-180 text-[#FFA600]' : ''
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96 pb-5' : 'max-h-0'
        }`}
      >
        <p className="px-5 text-[#86868b] leading-relaxed">{item.answer}</p>
      </div>
    </div>
  );
}
