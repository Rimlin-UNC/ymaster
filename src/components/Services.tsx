import { useScrollReveal } from '../hooks/useScrollReveal';
import { services } from '../data/content';
import { Landmark, Layers, Home, Wrench, PaintBucket, Palette, ArrowRight } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  foundation: <Landmark className="w-6 h-6" />,
  walls: <Layers className="w-6 h-6" />,
  roof: <Home className="w-6 h-6" />,
  engineering: <Wrench className="w-6 h-6" />,
  finishing: <PaintBucket className="w-6 h-6" />,
  design: <Palette className="w-6 h-6" />,
};

interface ServicesProps {
  onOpenServices?: () => void;
}

export function Services({ onOpenServices }: ServicesProps) {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section className="py-24 bg-white" id="services">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-sm font-semibold text-[#FFA600] uppercase tracking-wider mb-3">Полный цикл работ</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            От нуля до <span className="gradient-text-blue">готового дома</span>
          </h2>
          <p className="text-lg text-[#86868b] max-w-2xl mx-auto">
            Выполняем весь спектр работ — вам не нужно искать субподрядчиков. 
            Один договор, одна ответственность, один результат.
          </p>
        </div>

        {/* Process line */}
        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-24 left-[8%] right-[8%] h-0.5 bg-gradient-to-r from-[#FFA600]/0 via-[#FFA600]/20 to-[#FFA600]/0" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <ServiceCard key={i} service={service} index={i} />
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16 flex flex-wrap justify-center gap-4">
          <a
            href="#calculator"
            className="group inline-flex items-center gap-2 rounded-full bg-[#1d1d1f] px-8 py-4 text-base font-medium text-white hover:bg-[#FFA600] transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            Получить смету на все работы
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          {onOpenServices && (
            <button
              onClick={onOpenServices}
              className="group inline-flex items-center gap-2 rounded-full border-2 border-[#FFA600] px-8 py-4 text-base font-medium text-[#FFA600] hover:bg-[#FFA600] hover:text-white transition-all shadow-sm hover:shadow-lg hover:-translate-y-0.5"
            >
              Все 10 услуг подробно
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <div
      ref={ref}
      className={`group relative rounded-3xl bg-[#f5f5f7] hover:bg-white p-6 lg:p-8 transition-all duration-700 hover:shadow-xl hover:-translate-y-1 cursor-default ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      {/* Step number */}
      <div className="absolute top-4 right-4 text-4xl font-bold text-[#1d1d1f]/5 group-hover:text-[#FFA600]/10 transition-colors">
        0{index + 1}
      </div>

      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FFA600] to-[#FFD060] flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform">
        {iconMap[service.icon]}
      </div>

      <h3 className="text-lg font-bold mb-2 group-hover:text-[#FFA600] transition-colors">
        {service.title}
      </h3>
      <p className="text-sm text-[#86868b] leading-relaxed">
        {service.description}
      </p>
    </div>
  );
}
