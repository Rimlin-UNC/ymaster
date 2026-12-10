import { useScrollReveal, useCounter } from '../hooks/useScrollReveal';
import { advantages } from '../data/content';

function CounterCard({ item, index, isVisible }: { item: typeof advantages[0]; index: number; isVisible: boolean }) {
  const count = useCounter(item.value, 2000, isVisible);

  return (
    <div
      className="text-center p-6 lg:p-8"
      style={{ animationDelay: `${index * 0.15}s` }}
    >
      <div className="text-5xl sm:text-6xl font-bold text-[#FFA600] mb-2 counter-value">
        {count}{item.suffix}
      </div>
      <div className="text-lg font-semibold text-[#1d1d1f] mb-1">{item.label}</div>
      <p className="text-sm text-[#86868b] max-w-[200px] mx-auto">{item.description}</p>
    </div>
  );
}

export function Advantages() {
  const { ref, isVisible } = useScrollReveal(0.2);

  return (
    <section className="py-20 bg-white" id="about">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`rounded-3xl bg-gradient-to-br from-[#f5f5f7] to-white border border-gray-100 overflow-hidden transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-gray-100">
            {advantages.map((item, i) => (
              <CounterCard key={i} item={item} index={i} isVisible={isVisible} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
