import { useScrollReveal } from '../hooks/useScrollReveal';
import { Phone, MessageCircle, ArrowRight } from 'lucide-react';

export function CTA() {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`relative rounded-3xl overflow-hidden transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#FFA600] via-[#E69500] to-[#CC8400]" />
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
          </div>

          <div className="relative px-6 py-16 lg:px-16 lg:py-20 text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 mb-6">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs font-medium text-white/80">Бесплатная консультация</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
              Готовы построить<br />дом мечты?
            </h2>

            <p className="text-lg text-white/70 max-w-xl mx-auto mb-10">
              Оставьте заявку и получите бесплатный расчёт стоимости, 
              3D-визуализацию и план строительства за 24 часа
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+79991234567"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-[#FFA600] hover:bg-white/90 transition-all shadow-xl hover:-translate-y-0.5"
              >
                <Phone className="w-5 h-5" />
                +7 (999) 123-45-67
              </a>
              <a
                href="#calculator"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white/10 border border-white/20 px-8 py-4 text-base font-semibold text-white hover:bg-white/20 transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                Написать в WhatsApp
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            <div className="flex flex-wrap gap-6 justify-center mt-10 text-sm text-white/50">
              <span>✓ Без предоплаты</span>
              <span>✓ Выезд инженера бесплатно</span>
              <span>✓ Фиксация цены в договоре</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
