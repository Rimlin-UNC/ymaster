import { useState, useRef, useEffect } from 'react';
import {
  ArrowLeft, ArrowRight, Phone, MessageCircle, ChevronDown, ChevronUp,
  Factory, Compass, Landmark, Building2, Home as HomeIcon,
  Wrench, PaintBucket, Palette, Hammer, TreePine,
  Shield, Clock, Ruler, Thermometer, Zap, Users, Package, Lock, Eye,
  FileText, Check, Edit3, Heart, BookOpen, Droplet, Wind, Snowflake,
  Sun, Target, TrendingDown, TrendingUp, Smile, Wifi, Star, X,
  ChevronLeft, ChevronRight, Play
} from 'lucide-react';
import { servicesData, serviceCategories, whyUsStats, comparisonData, type ServiceDetail } from '../data/services';

// Icon mapping
const serviceIcons: Record<string, React.ReactNode> = {
  factory: <Factory className="w-6 h-6" />,
  blueprint: <Compass className="w-6 h-6" />,
  foundation: <Landmark className="w-6 h-6" />,
  building: <Building2 className="w-6 h-6" />,
  roof: <HomeIcon className="w-6 h-6" />,
  wrench: <Wrench className="w-6 h-6" />,
  paintbrush: <PaintBucket className="w-6 h-6" />,
  paint: <Hammer className="w-6 h-6" />,
  palette: <Palette className="w-6 h-6" />,
  key: <Lock className="w-6 h-6" />,
  tree: <TreePine className="w-6 h-6" />,
};

const benefitIcons: Record<string, React.ReactNode> = {
  shield: <Shield className="w-5 h-5" />,
  clock: <Clock className="w-5 h-5" />,
  ruler: <Ruler className="w-5 h-5" />,
  thermometer: <Thermometer className="w-5 h-5" />,
  zap: <Zap className="w-5 h-5" />,
  users: <Users className="w-5 h-5" />,
  package: <Package className="w-5 h-5" />,
  lock: <Lock className="w-5 h-5" />,
  eye: <Eye className="w-5 h-5" />,
  file: <FileText className="w-5 h-5" />,
  check: <Check className="w-5 h-5" />,
  edit: <Edit3 className="w-5 h-5" />,
  heart: <Heart className="w-5 h-5" />,
  book: <BookOpen className="w-5 h-5" />,
  target: <Target className="w-5 h-5" />,
  'trending-down': <TrendingDown className="w-5 h-5" />,
  'trending-up': <TrendingUp className="w-5 h-5" />,
  smile: <Smile className="w-5 h-5" />,
  droplet: <Droplet className="w-5 h-5" />,
  wind: <Wind className="w-5 h-5" />,
  snowflake: <Snowflake className="w-5 h-5" />,
  sun: <Sun className="w-5 h-5" />,
  palette: <Palette className="w-5 h-5" />,
  home: <HomeIcon className="w-5 h-5" />,
  wifi: <Wifi className="w-5 h-5" />,
  tree: <TreePine className="w-5 h-5" />,
  star: <Star className="w-5 h-5" />,
};

interface ServicesPageProps {
  onBack: () => void;
  onOpenCalculator: () => void;
}

export function ServicesPage({ onBack, onOpenCalculator }: ServicesPageProps) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedService, setSelectedService] = useState<ServiceDetail | null>(null);
  const [showComparison, setShowComparison] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);

  const filteredServices = activeCategory === 'all'
    ? servicesData
    : servicesData.filter(s => {
        const catMap: Record<string, string[]> = {
          construction: ['foundation', 'house-assembly', 'roofing', 'turnkey'],
          engineering: ['engineering', 'sip-production'],
          finishing: ['facade', 'interior-finishing', 'landscaping'],
          design: ['project-design', 'interior-design'],
        };
        return catMap[activeCategory]?.includes(s.id);
      });

  useEffect(() => {
    if (selectedService) {
      topRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [selectedService]);

  if (selectedService) {
    return <ServiceDetailPage service={selectedService} onBack={() => setSelectedService(null)} onOpenCalculator={onOpenCalculator} />;
  }

  return (
    <div ref={topRef} className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-white/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-14 items-center justify-between">
            <button onClick={onBack} className="flex items-center gap-2 text-sm font-medium text-[#0071e3] hover:text-[#0077ED] transition-colors">
              <ArrowLeft className="w-4 h-4" />
              На главную
            </button>
            <a href="#" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#0071e3] to-[#00c7ff]">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L3 7V17L12 22L21 17V7L12 2Z" fill="white" opacity="0.9"/>
                  <path d="M12 6L8 8.5V13.5L12 16L16 13.5V8.5L12 6Z" fill="#0071e3"/>
                  <path d="M12 8L10 9.2V12.8L12 14L14 12.8V9.2L12 8Z" fill="white"/>
                </svg>
              </div>
              <span className="text-lg font-semibold tracking-tight">
                Я<span className="text-[#0071e3]">мастер</span>
              </span>
            </a>
            <a href="tel:+79991234567" className="flex items-center gap-1.5 text-xs font-medium text-[#1d1d1f]/70 hover:text-[#0071e3]">
              <Phone className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">+7 (999) 123-45-67</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#f5f5f7] to-white py-20 lg:py-28">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#0071e3] rounded-full blur-[100px]" />
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-[#00c7ff] rounded-full blur-[120px]" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#0071e3]/10 px-4 py-1.5 text-xs font-semibold text-[#0071e3] mb-6">
            <Wrench className="w-3.5 h-3.5" />
            Полный цикл строительства
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            От идеи до <span className="bg-gradient-to-r from-[#0071e3] to-[#00c7ff] bg-clip-text text-transparent">готового дома</span>
          </h1>
          <p className="text-lg sm:text-xl text-[#86868b] max-w-3xl mx-auto mb-10">
            10 профессиональных услуг в одном месте. Один договор, одна ответственность, 
            один результат. Вам не нужны другие подрядчики.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={onOpenCalculator}
              className="group inline-flex items-center gap-2 rounded-full bg-[#0071e3] px-8 py-4 text-base font-medium text-white hover:bg-[#0077ED] transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Рассчитать стоимость
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => setShowComparison(true)}
              className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-medium text-[#1d1d1f] border border-gray-200 hover:border-[#0071e3] hover:text-[#0071e3] transition-all shadow-sm hover:shadow-md"
            >
              СИП vs Кирпич vs Дерево
            </button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-[#1d1d1f]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {whyUsStats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-[#0071e3] to-[#00c7ff] bg-clip-text text-transparent mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-white/60">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="sticky top-14 z-40 bg-white/90 backdrop-blur-xl border-b border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 py-3 overflow-x-auto scrollbar-hide">
            {serviceCategories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat.id
                    ? 'bg-[#0071e3] text-white shadow-md'
                    : 'bg-[#f5f5f7] text-[#1d1d1f]/70 hover:bg-[#e8e8ed]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service, i) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={i}
                onClick={() => setSelectedService(service)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Process Overview */}
      <section className="py-20 bg-[#f5f5f7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-[#0071e3] uppercase tracking-wider mb-3">Как мы работаем</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              6 шагов до вашего <span className="bg-gradient-to-r from-[#0071e3] to-[#00c7ff] bg-clip-text text-transparent">идеального дома</span>
            </h2>
          </div>
          <div className="relative">
            <div className="hidden lg:block absolute top-16 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-[#0071e3]/0 via-[#0071e3]/30 to-[#0071e3]/0" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { step: '01', title: 'Консультация', desc: 'Бесплатная встреча, обсуждение проекта, выезд на участок. Ответим на все вопросы.', icon: <MessageCircle className="w-6 h-6" /> },
                { step: '02', title: 'Проектирование', desc: 'Разработка проекта, 3D-визуализация, расчёт сметы. Вы видите дом до строительства.', icon: <Compass className="w-6 h-6" /> },
                { step: '03', title: 'Производство', desc: 'Изготовление СИП-панелей на нашем заводе по вашему проекту за 2-5 дней.', icon: <Factory className="w-6 h-6" /> },
                { step: '04', title: 'Строительство', desc: 'Фундамент, сборка, кровля. Коробка дома готова за 7-21 день.', icon: <Building2 className="w-6 h-6" /> },
                { step: '05', title: 'Инженерия и отделка', desc: 'Все коммуникации, фасад, внутренняя отделка. Дом готов к жизни.', icon: <Wrench className="w-6 h-6" /> },
                { step: '06', title: 'Сдача и гарантия', desc: 'Приёмка, документы, гарантия 5 лет. Вы вселяетесь в готовый дом.', icon: <HomeIcon className="w-6 h-6" /> },
              ].map((item, i) => (
                <div key={i} className="relative text-center group">
                  <div className="relative z-10 mx-auto w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0071e3] to-[#00c7ff] flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform shadow-lg">
                    {item.icon}
                  </div>
                  <div className="text-xs font-bold text-[#0071e3] mb-1">Шаг {item.step}</div>
                  <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                  <p className="text-sm text-[#86868b] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-[#0071e3] to-[#00c7ff] text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Готовы начать строительство?
          </h2>
          <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
            Оставьте заявку — мы свяжемся с вами в течение 30 минут, 
            ответим на все вопросы и рассчитаем стоимость вашего проекта бесплатно.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={onOpenCalculator}
              className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-[#0071e3] hover:bg-gray-50 transition-all shadow-xl"
            >
              Рассчитать стоимость
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <a
              href="tel:+79991234567"
              className="inline-flex items-center gap-2 rounded-full border-2 border-white/30 px-8 py-4 text-base font-semibold text-white hover:bg-white/10 transition-all"
            >
              <Phone className="w-4 h-4" />
              Позвонить нам
            </a>
          </div>
        </div>
      </section>

      {/* Footer mini */}
      <footer className="bg-[#1d1d1f] text-white py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">© 2025 ООО «Ямастер». Строим. Надёжно. Навсегда.</p>
          <button onClick={onBack} className="text-xs text-white/40 hover:text-white transition-colors">← На главную</button>
        </div>
      </footer>

      {/* Comparison Modal */}
      {showComparison && (
        <ComparisonModal onClose={() => setShowComparison(false)} />
      )}
    </div>
  );
}

/* ============================================================
   Service Card
   ============================================================ */
function ServiceCard({ service, index, onClick }: { service: ServiceDetail; index: number; onClick: () => void }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) setIsVisible(true); }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      onClick={onClick}
      className={`group relative rounded-3xl overflow-hidden bg-[#f5f5f7] hover:bg-white transition-all duration-700 cursor-pointer hover:shadow-2xl hover:-translate-y-2 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 0.08}s` }}
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <div className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r ${service.gradient} px-3 py-1 text-xs font-semibold text-white mb-2`}>
            {serviceIcons[service.icon]}
            <span>{service.price}</span>
          </div>
        </div>
        <div className="absolute top-4 right-4 text-white/30 text-5xl font-bold leading-none select-none">
          {String(index + 1).padStart(2, '0')}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 group-hover:text-[#0071e3] transition-colors">
          {service.title}
        </h3>
        <p className="text-sm text-[#86868b] leading-relaxed mb-4">
          {service.description}
        </p>

        {/* Benefits mini */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          {service.benefits.slice(0, 4).map((b, i) => (
            <div key={i} className="flex items-center gap-1.5 text-xs">
              <span className="text-[#0071e3]">{benefitIcons[b.icon] || <Check className="w-3.5 h-3.5" />}</span>
              <span className="text-[#86868b]">{b.title}:</span>
              <span className="font-semibold text-[#1d1d1f]">{b.value}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-[#86868b]">
            <Clock className="w-3 h-3 inline mr-1" />
            {service.duration}
          </span>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-[#0071e3] group-hover:gap-2 transition-all">
            Подробнее <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   Service Detail Page
   ============================================================ */
function ServiceDetailPage({ service, onBack, onOpenCalculator }: { service: ServiceDetail; onBack: () => void; onOpenCalculator: () => void }) {
  const [activeTab, setActiveTab] = useState<'overview' | 'process' | 'faq'>('overview');
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const allImages = [service.image, ...service.gallery];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-white/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-14 items-center justify-between">
            <button onClick={onBack} className="flex items-center gap-2 text-sm font-medium text-[#0071e3] hover:text-[#0077ED] transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Все услуги
            </button>
            <span className="text-sm font-semibold text-[#1d1d1f] truncate max-w-[200px]">{service.title}</span>
            <button
              onClick={() => setShowForm(true)}
              className="rounded-full bg-[#0071e3] px-4 py-1.5 text-xs font-medium text-white hover:bg-[#0077ED] transition-colors"
            >
              Заказать
            </button>
          </div>
        </div>
      </header>

      {/* Hero with gallery */}
      <section className="relative">
        <div className="relative h-[50vh] sm:h-[60vh] overflow-hidden">
          <img
            src={allImages[galleryIndex]}
            alt={service.title}
            className="w-full h-full object-cover transition-all duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

          {/* Gallery nav */}
          {allImages.length > 1 && (
            <>
              <button
                onClick={() => setGalleryIndex(i => i > 0 ? i - 1 : allImages.length - 1)}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setGalleryIndex(i => i < allImages.length - 1 ? i + 1 : 0)}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex gap-2">
                {allImages.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setGalleryIndex(i)}
                    className={`w-2 h-2 rounded-full transition-all ${i === galleryIndex ? 'bg-white w-6' : 'bg-white/40'}`}
                  />
                ))}
              </div>
            </>
          )}

          {/* Title overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-10">
            <div className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${service.gradient} px-4 py-1.5 text-xs font-semibold text-white mb-3`}>
              {serviceIcons[service.icon]}
              {service.price} · {service.duration}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-2">
              {service.title}
            </h1>
            <p className="text-lg text-white/80 max-w-2xl">{service.subtitle}</p>
          </div>
        </div>
      </section>

      {/* Benefits strip */}
      <section className="bg-[#1d1d1f] py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {service.benefits.map((b, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-2xl bg-white/5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0071e3]/20 to-[#00c7ff]/20 flex items-center justify-center text-[#00c7ff]">
                  {benefitIcons[b.icon] || <Check className="w-5 h-5" />}
                </div>
                <div>
                  <div className="text-xl font-bold text-white">{b.value}</div>
                  <div className="text-xs text-white/50">{b.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="sticky top-14 z-30 bg-white/90 backdrop-blur-xl border-b border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex gap-1 py-2">
          {[
            { id: 'overview' as const, label: 'Обзор' },
            { id: 'process' as const, label: 'Этапы работ' },
            { id: 'faq' as const, label: 'Вопросы' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-[#0071e3] text-white'
                  : 'text-[#86868b] hover:bg-[#f5f5f7]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Content */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {activeTab === 'overview' && (
            <div className="grid lg:grid-cols-5 gap-10">
              {/* Main */}
              <div className="lg:col-span-3 space-y-8">
                <div>
                  <h2 className="text-2xl font-bold mb-4">О услуге</h2>
                  <p className="text-[#1d1d1f]/80 leading-relaxed text-lg">{service.fullDescription}</p>
                </div>

                {/* Features */}
                <div>
                  <h3 className="text-xl font-bold mb-4">Что входит</h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {service.features.map((f, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-[#f5f5f7] hover:bg-[#e8e8ed] transition-colors">
                        <div className="mt-0.5 w-5 h-5 rounded-full bg-gradient-to-br from-[#0071e3] to-[#00c7ff] flex items-center justify-center flex-shrink-0">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-sm text-[#1d1d1f]/80">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Gallery */}
                <div>
                  <h3 className="text-xl font-bold mb-4">Фотогалерея</h3>
                  <div className="grid grid-cols-3 gap-3">
                    {allImages.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setGalleryIndex(i)}
                        className={`relative rounded-xl overflow-hidden aspect-[4/3] ${i === galleryIndex ? 'ring-2 ring-[#0071e3]' : ''}`}
                      >
                        <img src={img} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform" loading="lazy" />
                        {i === galleryIndex && (
                          <div className="absolute inset-0 bg-[#0071e3]/10 flex items-center justify-center">
                            <Play className="w-6 h-6 text-white" />
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-2 space-y-6">
                {/* Price card */}
                <div className={`rounded-3xl bg-gradient-to-br ${service.gradient} p-6 text-white`}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
                      {serviceIcons[service.icon]}
                    </div>
                    <div>
                      <div className="text-sm text-white/80">Стоимость</div>
                      <div className="text-2xl font-bold">{service.price}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-white/80 mb-4">
                    <Clock className="w-4 h-4" />
                    Срок: {service.duration}
                  </div>
                  <button
                    onClick={() => setShowForm(true)}
                    className="w-full rounded-2xl bg-white py-3 text-center text-base font-semibold text-[#1d1d1f] hover:bg-gray-100 transition-colors"
                  >
                    Заказать услугу
                  </button>
                </div>

                {/* Calculator link */}
                <div className="rounded-3xl bg-[#f5f5f7] p-6">
                  <h4 className="font-bold mb-2">Точный расчёт</h4>
                  <p className="text-sm text-[#86868b] mb-4">
                    Рассчитайте стоимость вашего дома в нашем калькуляторе с учётом всех параметров
                  </p>
                  <button
                    onClick={onOpenCalculator}
                    className="w-full rounded-2xl bg-[#0071e3] py-3 text-center text-sm font-semibold text-white hover:bg-[#0077ED] transition-colors"
                  >
                    Открыть калькулятор
                  </button>
                </div>

                {/* Contact */}
                <div className="rounded-3xl border border-gray-200 p-6">
                  <h4 className="font-bold mb-3">Остались вопросы?</h4>
                  <div className="space-y-3">
                    <a href="tel:+79991234567" className="flex items-center gap-3 p-3 rounded-xl bg-[#f5f5f7] hover:bg-[#e8e8ed] transition-colors">
                      <Phone className="w-5 h-5 text-[#0071e3]" />
                      <div>
                        <div className="text-sm font-medium">Позвонить</div>
                        <div className="text-xs text-[#86868b]">+7 (999) 123-45-67</div>
                      </div>
                    </a>
                    <a href="https://wa.me/79991234567" className="flex items-center gap-3 p-3 rounded-xl bg-[#f5f5f7] hover:bg-[#e8e8ed] transition-colors">
                      <MessageCircle className="w-5 h-5 text-[#34C759]" />
                      <div>
                        <div className="text-sm font-medium">WhatsApp</div>
                        <div className="text-xs text-[#86868b]">Ответим за 5 минут</div>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'process' && (
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-8 text-center">
                Этапы выполнения: <span className="text-[#0071e3]">{service.title}</span>
              </h2>
              <div className="space-y-6">
                {service.process.map((p, i) => (
                  <div key={i} className="group flex gap-6 items-start">
                    <div className="flex-shrink-0 relative">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:scale-110 transition-transform`}>
                        {p.step}
                      </div>
                      {i < service.process.length - 1 && (
                        <div className="absolute top-14 left-1/2 -translate-x-1/2 w-0.5 h-12 bg-gradient-to-b from-gray-200 to-transparent" />
                      )}
                    </div>
                    <div className="flex-1 pb-8">
                      <h3 className="text-lg font-bold mb-1 group-hover:text-[#0071e3] transition-colors">{p.title}</h3>
                      <p className="text-sm text-[#86868b] leading-relaxed">{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'faq' && (
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold mb-8 text-center">Частые вопросы</h2>
              <div className="space-y-4">
                {service.faq.map((item, i) => (
                  <FAQItem key={i} question={item.q} answer={item.a} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Related services */}
      <section className="py-16 bg-[#f5f5f7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8 text-center">Другие услуги</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {servicesData.filter(s => s.id !== service.id).slice(0, 3).map(s => (
              <button
                key={s.id}
                onClick={() => {
                  window.scrollTo(0, 0);
                  onBack();
                  setTimeout(() => {
                    const el = document.getElementById(s.id);
                    if (el) el.click();
                  }, 100);
                }}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white hover:shadow-lg transition-all text-left group"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.gradient} flex items-center justify-center text-white flex-shrink-0 group-hover:scale-110 transition-transform`}>
                  {serviceIcons[s.icon]}
                </div>
                <div>
                  <div className="font-semibold group-hover:text-[#0071e3] transition-colors">{s.title}</div>
                  <div className="text-xs text-[#86868b]">{s.price} · {s.duration}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Order form modal */}
      {showForm && (
        <OrderFormModal
          service={service}
          onClose={() => { setShowForm(false); setFormSent(false); }}
          formSent={formSent}
          onSend={() => setFormSent(true)}
        />
      )}
    </div>
  );
}

/* ============================================================
   FAQ Item
   ============================================================ */
function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl bg-[#f5f5f7] hover:bg-white hover:shadow-md transition-all overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between p-5 text-left">
        <span className="font-semibold pr-4">{question}</span>
        {open ? <ChevronUp className="w-5 h-5 text-[#0071e3] flex-shrink-0" /> : <ChevronDown className="w-5 h-5 text-[#86868b] flex-shrink-0" />}
      </button>
      <div className={`transition-all duration-300 overflow-hidden ${open ? 'max-h-40 pb-5 px-5' : 'max-h-0'}`}>
        <p className="text-sm text-[#86868b] leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}

/* ============================================================
   Comparison Modal
   ============================================================ */
function ComparisonModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
      <div
        className="relative bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between p-5 bg-white/90 backdrop-blur-xl border-b border-gray-100 rounded-t-3xl">
          <h2 className="text-xl font-bold">
            Сравнение: <span className="text-[#0071e3]">СИП</span> vs Кирпич vs Дерево
          </h2>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-[#f5f5f7] flex items-center justify-center hover:bg-[#e8e8ed] transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5">
          {/* Header row */}
          <div className="grid grid-cols-4 gap-3 mb-4">
            <div className="text-sm font-semibold text-[#86868b]">Параметр</div>
            <div className="text-center">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#0071e3]/10 px-3 py-1 text-xs font-bold text-[#0071e3]">
                🏗️ СИП
              </div>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-600">
                🧱 Кирпич
              </div>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700">
                🪵 Дерево
              </div>
            </div>
          </div>

          {/* Rows */}
          <div className="space-y-2">
            {comparisonData.map((row, i) => (
              <div key={i} className="grid grid-cols-4 gap-3 items-center p-3 rounded-xl bg-[#f5f5f7] hover:bg-[#e8e8ed] transition-colors">
                <div className="text-xs sm:text-sm font-medium text-[#1d1d1f]">{row.param}</div>
                <div className={`text-center text-sm font-bold ${row.winner === 'sip' ? 'text-[#0071e3]' : 'text-[#1d1d1f]'}`}>
                  {row.winner === 'sip' && <span className="text-xs mr-1">🏆</span>}
                  {row.sip}
                </div>
                <div className={`text-center text-sm ${row.winner === 'brick' ? 'font-bold text-orange-600' : 'text-[#86868b]'}`}>
                  {row.winner === 'brick' && <span className="text-xs mr-1">🏆</span>}
                  {row.brick}
                </div>
                <div className={`text-center text-sm ${row.winner === 'wood' ? 'font-bold text-amber-700' : 'text-[#86868b]'}`}>
                  {row.winner === 'wood' && <span className="text-xs mr-1">🏆</span>}
                  {row.wood}
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="mt-6 p-5 rounded-2xl bg-gradient-to-r from-[#0071e3] to-[#00c7ff] text-white text-center">
            <div className="text-lg font-bold mb-2">СИП-панели — лидер по 7 из 8 параметров</div>
            <p className="text-sm text-white/80">
              Единственный параметр, в котором кирпич выигрывает — максимальный срок эксплуатации.
              Но 80 лет службы СИП-дома — это больше, чем достаточно.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   Order Form Modal
   ============================================================ */
function OrderFormModal({ service, onClose, formSent, onSend }: {
  service: ServiceDetail;
  onClose: () => void;
  formSent: boolean;
  onSend: () => void;
}) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSend();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
      <div
        className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h2 className="text-lg font-bold">Заказать: {service.title}</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-[#f5f5f7] flex items-center justify-center hover:bg-[#e8e8ed]">
            <X className="w-4 h-4" />
          </button>
        </div>

        {formSent ? (
          <div className="p-10 text-center">
            <div className="w-16 h-16 rounded-full bg-[#34C759]/10 flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-[#34C759]" />
            </div>
            <h3 className="text-xl font-bold mb-2">Заявка отправлена!</h3>
            <p className="text-sm text-[#86868b] mb-6">
              Мы свяжемся с вами в течение 30 минут для обсуждения деталей.
            </p>
            <button onClick={onClose} className="rounded-full bg-[#0071e3] px-6 py-3 text-white font-medium">
              Отлично
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 space-y-4">
            <div className={`flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r ${service.gradient} text-white`}>
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                {serviceIcons[service.icon]}
              </div>
              <div>
                <div className="text-sm font-semibold">{service.title}</div>
                <div className="text-xs text-white/80">{service.price} · {service.duration}</div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Ваше имя</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                required
                placeholder="Иван Иванов"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-[#0071e3] focus:outline-none focus:ring-2 focus:ring-[#0071e3]/20"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Телефон</label>
              <input
                type="tel"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                required
                placeholder="+7 (999) 123-45-67"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-[#0071e3] focus:outline-none focus:ring-2 focus:ring-[#0071e3]/20"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Комментарий</label>
              <textarea
                value={message}
                onChange={e => setMessage(e.target.value)}
                rows={3}
                placeholder="Опишите ваш проект или задайте вопрос..."
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-[#0071e3] focus:outline-none focus:ring-2 focus:ring-[#0071e3]/20 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#0071e3] py-3.5 text-base font-semibold text-white hover:bg-[#0077ED] transition-colors shadow-lg"
            >
              Отправить заявку
            </button>

            <p className="text-xs text-center text-[#86868b]">
              Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
