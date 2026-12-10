import { useScrollReveal } from '../hooks/useScrollReveal';
import { sipPanels, ospOptions } from '../data/content';
import { Check, Star } from 'lucide-react';

export function Panels() {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section className="py-24 bg-[#fbfbfd]" id="panels">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div ref={ref} className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-sm font-semibold text-[#FFA600] uppercase tracking-wider mb-3">Наша продукция</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            СИП-панели <span className="gradient-text-blue">2500×1250</span>
          </h2>
          <p className="text-lg text-[#86868b] max-w-2xl mx-auto">
            Собственное производство гарантирует качество каждой панели. 
            Три варианта толщины для любых строительных задач.
          </p>
        </div>

        {/* Panels grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {sipPanels.map((panel, i) => (
            <PanelCard key={i} panel={panel} index={i} />
          ))}
        </div>

        {/* OSP options */}
        <div className="rounded-3xl bg-gradient-to-br from-[#1d1d1f] to-[#2d2d2f] p-8 lg:p-12 text-white">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-sm font-semibold text-[#FFD060] uppercase tracking-wider mb-3">ОСП плиты</p>
              <h3 className="text-2xl lg:text-3xl font-bold mb-4">Два варианта толщины ОСП</h3>
              <p className="text-white/60 mb-6">
                Используем ОСП-3 высшего сорта с влагостойкой обработкой. 
                Класс эмиссии E1 — безопасно для жилых помещений.
              </p>
              <div className="space-y-4">
                {ospOptions.map((osp, i) => (
                  <div key={i} className="flex items-start gap-3 bg-white/5 rounded-2xl p-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-[#FFA600] flex items-center justify-center">
                      <span className="text-sm font-bold">{osp.thickness}</span>
                    </div>
                    <div>
                      <p className="font-semibold">ОСП-3 {osp.thickness}</p>
                      <p className="text-sm text-white/50">{osp.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80"
                  alt="Производство СИП-панелей"
                  className="w-full h-[300px] object-cover rounded-2xl"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-[#FFA600] rounded-2xl p-4 shadow-xl hidden lg:block">
                <p className="text-sm font-semibold">Сертификат ISO</p>
                <p className="text-xs text-white/70">Контроль качества</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PanelCard({ panel, index }: { panel: typeof sipPanels[0]; index: number }) {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <div
      ref={ref}
      className={`relative group rounded-3xl border transition-all duration-700 ${
        panel.popular
          ? 'border-[#FFA600] bg-white shadow-xl shadow-[#FFA600]/10'
          : 'border-gray-200 bg-white hover:border-[#FFA600]/30 hover:shadow-lg'
      } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${index * 0.15}s` }}
    >
      {panel.popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 bg-[#FFA600] text-white text-xs font-semibold px-4 py-1 rounded-full">
          <Star className="w-3 h-3 fill-current" /> Популярный
        </div>
      )}

      <div className="p-6 lg:p-8">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FFA600]/10 to-[#FFD060]/10 mb-4">
            <span className="text-2xl font-bold text-[#FFA600]">{panel.thickness.replace(' мм', '')}</span>
          </div>
          <h3 className="text-xl font-bold mb-1">СИП {panel.thickness}</h3>
          <p className="text-sm text-[#86868b]">{panel.description}</p>
        </div>

        <div className="space-y-3 mb-6">
          {[
            { label: 'Теплосопротивление', value: panel.thermal },
            { label: 'Вес панели', value: panel.weight },
            { label: 'Применение', value: panel.use },
          ].map((spec, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
              <span className="text-sm text-[#86868b]">{spec.label}</span>
              <span className="text-sm font-medium">{spec.value}</span>
            </div>
          ))}
        </div>

        <div className="text-center mb-6">
          <p className="text-2xl font-bold text-[#FFA600]">{panel.price}</p>
        </div>

        <a
          href="#calculator"
          className={`w-full inline-flex items-center justify-center gap-2 rounded-full py-3 text-sm font-medium transition-all ${
            panel.popular
              ? 'bg-[#FFA600] text-white hover:bg-[#E69500] shadow-lg shadow-[#FFA600]/25'
              : 'bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#FFA600] hover:text-white'
          }`}
        >
          <Check className="w-4 h-4" />
          Заказать расчёт
        </a>
      </div>
    </div>
  );
}
