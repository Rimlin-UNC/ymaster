import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#1d1d1f] text-white" id="contacts">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#FFA600] to-[#FFD060]">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L3 7V17L12 22L21 17V7L12 2Z" fill="white" opacity="0.9"/>
                  <path d="M12 6L8 8.5V13.5L12 16L16 13.5V8.5L12 6Z" fill="#FFA600"/>
                  <path d="M12 8L10 9.2V12.8L12 14L14 12.8V9.2L12 8Z" fill="white"/>
                </svg>
              </div>
              <span className="text-lg font-semibold">
                Я<span className="text-[#FFA600]">мастер</span>
              </span>
            </div>
            <p className="text-xs italic text-[#FFD060]/70 mb-3">Строим. Надёжно. Навсегда.</p>
            <p className="text-sm text-white/50 mb-4 leading-relaxed">
              ООО «Ямастер» — производство СИП-панелей и строительство 
              энергоэффективных домов под ключ.
            </p>
            <div className="space-y-2">
              <a href="tel:+79991234567" className="flex items-center gap-2 text-sm text-white/70 hover:text-[#FFA600] transition-colors">
                <Phone className="w-4 h-4" />
                +7 (999) 123-45-67
              </a>
              <a href="mailto:info@yamaster.ru" className="flex items-center gap-2 text-sm text-white/70 hover:text-[#FFA600] transition-colors">
                <Mail className="w-4 h-4" />
                info@yamaster.ru
              </a>
              <div className="flex items-center gap-2 text-sm text-white/70">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                г. Москва, ул. Строителей, 15
              </div>
              <div className="flex items-center gap-2 text-sm text-white/70">
                <Clock className="w-4 h-4 flex-shrink-0" />
                Пн-Сб: 9:00 - 19:00
              </div>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold mb-4">Продукция</h4>
            <ul className="space-y-2">
              {['СИП-панели 100 мм', 'СИП-панели 125 мм', 'СИП-панели 150 мм', 'ОСП-3 9 мм', 'ОСП-3 12 мм', 'Домокомплекты'].map((item) => (
                <li key={item}>
                  <a href="#panels" className="text-sm text-white/50 hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Услуги</h4>
            <ul className="space-y-2">
              {['Строительство домов', 'Фундаментные работы', 'Кровельные работы', 'Инженерные системы', 'Отделочные работы', 'Дизайн интерьера'].map((item) => (
                <li key={item}>
                  <a href="#services" className="text-sm text-white/50 hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-semibold mb-4">Информация</h4>
            <ul className="space-y-2">
              {['О компании', 'Наши проекты', 'Блог', 'Отзывы клиентов', 'Калькулятор стоимости', 'Политика конфиденциальности'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-white/50 hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-white/30">
              © 2025 ООО «Ямастер». Все права защищены. ИНН: 7701234567
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-xs text-white/30 hover:text-white/50 transition-colors">
                Политика конфиденциальности
              </a>
              <a href="#" className="text-xs text-white/30 hover:text-white/50 transition-colors">
                Договор оферты
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
