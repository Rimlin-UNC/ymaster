import { useScrollReveal } from '../hooks/useScrollReveal';
import { ClipboardCheck, Ruler, Hammer, Key } from 'lucide-react';

const steps = [
  {
    icon: <ClipboardCheck className="w-6 h-6" />,
    title: 'Заявка и проект',
    description: 'Оставляете заявку → бесплатная консультация → выбор проекта → составление сметы → подписание договора',
    duration: '1-3 дня',
  },
  {
    icon: <Ruler className="w-6 h-6" />,
    title: 'Подготовка',
    description: 'Разработка рабочей документации → производство панелей → подготовка участка → устройство фундамента',
    duration: '7-14 дней',
  },
  {
    icon: <Hammer className="w-6 h-6" />,
    title: 'Строительство',
    description: 'Монтаж домокомплекта → кровля → окна и двери → инженерные системы → внешняя отделка',
    duration: '14-45 дней',
  },
  {
    icon: <Key className="w-6 h-6" />,
    title: 'Сдача объекта',
    description: 'Внутренняя отделка → дизайн интерьера → финальная проверка → акт приёма → передача ключей',
    duration: '14-30 дней',
  },
];

export function Process() {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section className="py-24 bg-[#fbfbfd]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-sm font-semibold text-[#FFA600] uppercase tracking-wider mb-3">Как мы работаем</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            4 шага к <span className="gradient-text-blue">вашему дому</span>
          </h2>
          <p className="text-lg text-[#86868b] max-w-2xl mx-auto">
            Прозрачный процесс от первого звонка до вручения ключей. 
            Вы контролируете каждый этап.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <StepCard key={i} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StepCard({ step, index }: { step: typeof steps[0]; index: number }) {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <div
      ref={ref}
      className={`relative group transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 0.15}s` }}
    >
      {/* Connector */}
      {index < 3 && (
        <div className="hidden md:block absolute top-8 left-[60%] right-[-40%] h-0.5 bg-gradient-to-r from-[#FFA600]/30 to-[#FFA600]/10 z-0" />
      )}

      <div className="relative z-10 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FFA600] to-[#FFD060] text-white mb-4 group-hover:scale-110 transition-transform shadow-lg shadow-[#FFA600]/20">
          {step.icon}
        </div>

        <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#FFA600] text-white text-xs font-bold mb-3 -mt-2">
          {index + 1}
        </div>

        <h3 className="text-lg font-bold mb-2">{step.title}</h3>
        <p className="text-sm text-[#86868b] leading-relaxed mb-3">{step.description}</p>
        <span className="inline-flex items-center rounded-full bg-[#FFA600]/10 px-3 py-1 text-xs font-medium text-[#FFA600]">
          {step.duration}
        </span>
      </div>
    </div>
  );
}
