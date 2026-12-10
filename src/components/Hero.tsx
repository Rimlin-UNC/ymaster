import { ArrowDown, Play, Shield, Zap, ThermometerSun } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#fbfbfd]">
      {/* Background gradient orbs */}
      <div className="absolute top-20 -left-40 w-96 h-96 bg-[#FFA600]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 -right-40 w-96 h-96 bg-[#FFD060]/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-[#FFA600]/5 to-[#FFD060]/5 rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="text-center lg:text-left animate-fade-in-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FFA600]/10 px-4 py-1.5 mb-6">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-medium text-[#FFA600]">Собственное производство СИП-панелей</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-6">
              Строим дома
              <br />
              <span className="gradient-text-blue">из СИП-панелей</span>
              <br />
              под ключ
            </h1>

            <p className="text-lg sm:text-xl text-[#86868b] max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed">
              От фундамента до дизайна интерьера. Одноэтажные дома до 180 м² 
              за <span className="text-[#1d1d1f] font-semibold">2-4 месяца</span> с экономией <span className="text-[#1d1d1f] font-semibold">до 30%</span>
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mb-10">
              <a
                href="#calculator"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#FFA600] px-8 py-4 text-base font-medium text-white hover:bg-[#E69500] transition-all shadow-lg shadow-[#FFA600]/25 hover:shadow-xl hover:shadow-[#FFA600]/30 hover:-translate-y-0.5"
              >
                Рассчитать стоимость
                <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </a>
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1d1d1f]/5 px-8 py-4 text-base font-medium text-[#1d1d1f] hover:bg-[#1d1d1f]/10 transition-all"
              >
                <Play className="w-4 h-4" />
                Смотреть проекты
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-6 justify-center lg:justify-start">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-[#FFA600]" />
                <span className="text-sm text-[#86868b]">Гарантия 25 лет</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-[#FFA600]" />
                <span className="text-sm text-[#86868b]">Сборка от 7 дней</span>
              </div>
              <div className="flex items-center gap-2">
                <ThermometerSun className="w-5 h-5 text-[#FFA600]" />
                <span className="text-sm text-[#86868b]">7x теплее кирпича</span>
              </div>
            </div>
          </div>

          {/* Right visual */}
          <div className="relative animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-black/10">
              <img
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80"
                alt="Современный дом из СИП-панелей"
                className="w-full h-[400px] lg:h-[500px] object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              
              {/* Floating card */}
              <div className="absolute bottom-6 left-6 right-6 glass rounded-2xl p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-[#86868b]">Готовый проект</p>
                    <p className="text-lg font-semibold text-[#1d1d1f]">Дом «Скандинавия» • 120 м²</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-[#86868b]">от</p>
                    <p className="text-lg font-bold text-[#FFA600]">2.8 млн ₽</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating stats */}
            <div className="absolute -top-4 -right-4 glass rounded-2xl p-3 shadow-lg animate-float hidden lg:block">
              <div className="text-center">
                <p className="text-2xl font-bold text-[#FFA600]">150+</p>
                <p className="text-[10px] text-[#86868b] font-medium">Построенных домов</p>
              </div>
            </div>

            <div className="absolute top-1/3 -left-4 glass rounded-2xl p-3 shadow-lg animate-float hidden lg:block" style={{ animationDelay: '1s' }}>
              <div className="flex items-center gap-2">
                <div className="flex -space-x-1">
                  {['😊', '🏠', '⭐'].map((e, i) => (
                    <span key={i} className="text-lg">{e}</span>
                  ))}
                </div>
                <div>
                  <p className="text-xs font-semibold">4.9 / 5</p>
                  <p className="text-[10px] text-[#86868b]">Рейтинг</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
