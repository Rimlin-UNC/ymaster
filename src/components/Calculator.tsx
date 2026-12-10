import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Calculator as CalcIcon, Send, CheckCircle2, ArrowRight, SlidersHorizontal } from 'lucide-react';

interface CalculatorProps {
  onOpenAdvanced?: () => void;
}

export function Calculator({ onOpenAdvanced }: CalculatorProps) {
  const { ref, isVisible } = useScrollReveal(0.1);
  const [area, setArea] = useState(100);
  const [thickness, setThickness] = useState('150');
  const [services, setServices] = useState({
    foundation: true,
    assembly: true,
    roof: true,
    engineering: false,
    finishing: false,
    design: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const basePricePerM2: Record<string, number> = {
    '100': 12000,
    '125': 14000,
    '150': 16000,
  };

  const servicePrices: Record<string, number> = {
    foundation: 3000,
    assembly: 5000,
    roof: 4000,
    engineering: 3500,
    finishing: 6000,
    design: 2000,
  };

  const serviceLabels: Record<string, string> = {
    foundation: 'Фундамент',
    assembly: 'Сборка дома',
    roof: 'Кровля',
    engineering: 'Инженерные системы',
    finishing: 'Чистовая отделка',
    design: 'Дизайн интерьера',
  };

  const calculateTotal = () => {
    let total = area * basePricePerM2[thickness];
    Object.entries(services).forEach(([key, val]) => {
      if (val) total += area * servicePrices[key];
    });
    return total;
  };

  const formatPrice = (n: number) =>
    new Intl.NumberFormat('ru-RU').format(n);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-24 bg-white" id="calculator">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-sm font-semibold text-[#FFA600] uppercase tracking-wider mb-3">Калькулятор</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Рассчитайте стоимость <span className="gradient-text-blue">за 30 секунд</span>
          </h2>
          <p className="text-lg text-[#86868b] max-w-2xl mx-auto">
            Подберите параметры и получите предварительную стоимость. 
            Точную смету подготовим бесплатно после замера.
          </p>
        </div>

        <div className="max-w-4xl mx-auto rounded-3xl bg-[#f5f5f7] border border-gray-100 overflow-hidden">
          {submitted ? (
            <div className="p-12 text-center">
              <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Заявка отправлена!</h3>
              <p className="text-[#86868b] mb-2">
                Расчётная стоимость: <span className="font-bold text-[#FFA600] text-xl">{formatPrice(calculateTotal())} ₽</span>
              </p>
              <p className="text-[#86868b]">
                Мы свяжемся с вами в течение 15 минут для уточнения деталей.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 inline-flex items-center gap-2 text-[#FFA600] font-medium hover:underline"
              >
                Пересчитать
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="grid lg:grid-cols-2">
              {/* Left: Calculator */}
              <div className="p-6 lg:p-10">
                <div className="flex items-center gap-2 mb-6">
                  <CalcIcon className="w-5 h-5 text-[#FFA600]" />
                  <h3 className="text-lg font-bold">Параметры дома</h3>
                </div>

                {/* Area slider */}
                <div className="mb-6">
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-medium text-[#86868b]">Площадь дома</label>
                    <span className="text-sm font-bold text-[#FFA600]">{area} м²</span>
                  </div>
                  <input
                    type="range"
                    min={40}
                    max={180}
                    step={5}
                    value={area}
                    onChange={(e) => setArea(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-[#86868b] mt-1">
                    <span>40 м²</span>
                    <span>180 м²</span>
                  </div>
                </div>

                {/* Thickness selector */}
                <div className="mb-6">
                  <label className="text-sm font-medium text-[#86868b] block mb-2">Толщина СИП-панели</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['100', '125', '150'].map((t) => (
                      <button
                        key={t}
                        onClick={() => setThickness(t)}
                        className={`py-3 rounded-xl text-sm font-medium transition-all ${
                          thickness === t
                            ? 'bg-[#FFA600] text-white shadow-lg shadow-[#FFA600]/25'
                            : 'bg-white text-[#1d1d1f] hover:bg-gray-50 border border-gray-200'
                        }`}
                      >
                        {t} мм
                      </button>
                    ))}
                  </div>
                </div>

                {/* Services checkboxes */}
                <div className="mb-6">
                  <label className="text-sm font-medium text-[#86868b] block mb-3">Услуги</label>
                  <div className="space-y-2">
                    {Object.entries(serviceLabels).map(([key, label]) => (
                      <label
                        key={key}
                        className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all ${
                          services[key as keyof typeof services]
                            ? 'bg-[#FFA600]/5 border border-[#FFA600]/20'
                            : 'bg-white border border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={services[key as keyof typeof services]}
                            onChange={(e) =>
                              setServices({ ...services, [key]: e.target.checked })
                            }
                            className="w-4 h-4 rounded accent-[#FFA600]"
                          />
                          <span className="text-sm font-medium">{label}</span>
                        </div>
                        <span className="text-xs text-[#86868b]">
                          +{formatPrice(servicePrices[key])} ₽/м²
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Result & Form */}
              <div className="bg-gradient-to-br from-[#1d1d1f] to-[#2d2d2f] p-6 lg:p-10 text-white flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold mb-6">Предварительная стоимость</h3>
                  
                  <div className="text-5xl font-bold text-[#FFD060] mb-2">
                    {formatPrice(calculateTotal())} ₽
                  </div>
                  <p className="text-white/50 text-sm mb-8">
                    * Окончательная стоимость определяется после замера
                  </p>

                  <div className="space-y-2 mb-8">
                    <div className="flex justify-between text-sm">
                      <span className="text-white/60">Домокомплект ({area} м² × {thickness} мм)</span>
                      <span>{formatPrice(area * basePricePerM2[thickness])} ₽</span>
                    </div>
                    {Object.entries(services).map(([key, val]) =>
                      val ? (
                        <div key={key} className="flex justify-between text-sm">
                          <span className="text-white/60">{serviceLabels[key]}</span>
                          <span>{formatPrice(area * servicePrices[key])} ₽</span>
                        </div>
                      ) : null
                    )}
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3">
                  <input
                    type="text"
                    placeholder="Ваше имя"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#FFA600] transition-colors"
                  />
                  <input
                    type="tel"
                    placeholder="+7 (___) ___-__-__"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#FFA600] transition-colors"
                  />
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#FFA600] hover:bg-[#E69500] text-white font-medium rounded-xl py-3.5 transition-all shadow-lg shadow-[#FFA600]/30 hover:shadow-xl animate-pulse-glow"
                  >
                    <Send className="w-4 h-4" />
                    Получить точный расчёт
                  </button>
                  <p className="text-center text-xs text-white/30">
                    Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности
                  </p>
                </form>
              </div>
            </div>
          )}
        </div>

        {/* Advanced Calculator Button */}
        {onOpenAdvanced && (
          <div className="text-center mt-8">
            <button
              onClick={onOpenAdvanced}
              className="group inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-[#1d1d1f] to-[#2d2d2f] px-8 py-5 text-white hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FFA600] to-[#FFD060] flex items-center justify-center flex-shrink-0">
                <SlidersHorizontal className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="text-base font-semibold">Расширенный калькулятор</p>
                <p className="text-xs text-white/50">Детальный расчёт: фундамент, кровля, фасад, инженерия, отделка</p>
              </div>
              <ArrowRight className="w-5 h-5 text-white/50 group-hover:translate-x-1 group-hover:text-white transition-all" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
