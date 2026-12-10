import { useMemo, useState, useCallback } from 'react';
import {
  ArrowLeft, Search, SlidersHorizontal, Filter, Heart, MessageCircle,
  Eye, Star, MapPin, ShieldCheck, Bookmark, Plus, Sparkles, CheckCircle2,
  TimerReset, Phone, Send, ChevronLeft, ChevronRight, X, Image as ImageIcon,
  TrendingUp, Clock, AlertCircle, Trash2, ZoomIn,
} from 'lucide-react';
import { listings, listingCategories, type Listing } from '../data/listings';
import type { UserProfile } from '../data/users';
import { avatarOptions, type AvatarOption } from '../data/avatars';
import { compressMultipleImages, formatFileSize, type CompressedImage } from '../utils/imageCompressor';

const formatPrice = (value: number, unit?: string) => {
  const formatted = new Intl.NumberFormat('ru-RU').format(value);
  return unit ? `${formatted} ${unit}` : `${formatted} ₽`;
};

const badgeStyles: Record<string, string> = {
  featured: 'bg-[#FFD700]/10 text-[#B8860B] border-[#FFD700]/30',
  hot: 'bg-[#FF5722]/10 text-[#BF360C] border-[#FF5722]/30',
  new: 'bg-[#4CAF50]/10 text-[#2E7D32] border-[#4CAF50]/30',
  sold: 'bg-[#9E9E9E]/10 text-[#424242] border-[#9E9E9E]/30',
};

const allPrices = listings.map((item) => item.price);
const PRICE_MIN = Math.min(...allPrices);
const PRICE_MAX = Math.max(...allPrices);
const cities = ['all', ...Array.from(new Set(listings.map((item) => item.city))).sort()];
const statusFilters = [
  { id: 'all', label: 'Все статусы' },
  { id: 'featured', label: 'Топ-предложение' },
  { id: 'hot', label: 'Горячие' },
  { id: 'new', label: 'Новые' },
  { id: 'sold', label: 'Продано' },
];

type SortOption = 'latest' | 'priceAsc' | 'priceDesc' | 'popular';

interface MarketplacePageProps {
  onBack: () => void;
  onOpenDashboard?: () => void;
  user?: UserProfile | null;
}

export function MarketplacePage({ onBack, onOpenDashboard, user }: MarketplacePageProps) {
  const [category, setCategory] = useState<(typeof listingCategories)[number]['id']>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('latest');
  const [priceRange, setPriceRange] = useState<[number, number]>([PRICE_MIN, PRICE_MAX]);
  const [cityFilter, setCityFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [favorites, setFavorites] = useState<Set<number>>(new Set());
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [showNewModal, setShowNewModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 9;

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const filteredListings = useMemo(() => {
    return listings
      .filter((item) => {
        const matchesCategory = category === 'all' || item.category === category;
        const haystack = `${item.title} ${item.description} ${item.city} ${item.seller.name}`.toLowerCase();
        const matchesSearch = haystack.includes(searchTerm.toLowerCase());
        const matchesCity = cityFilter === 'all' || item.city === cityFilter;
        const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
        const matchesPrice = item.price >= priceRange[0] && item.price <= priceRange[1];
        const matchesVerified = !verifiedOnly || item.seller.verified;
        return matchesCategory && matchesSearch && matchesCity && matchesStatus && matchesPrice && matchesVerified;
      })
      .sort((a, b) => {
        switch (sortBy) {
          case 'priceAsc': return a.price - b.price;
          case 'priceDesc': return b.price - a.price;
          case 'popular': return b.inquiries + b.views - (a.inquiries + a.views);
          default: return b.id - a.id;
        }
      });
  }, [category, searchTerm, cityFilter, statusFilter, priceRange, verifiedOnly, sortBy]);

  const totalPages = Math.ceil(filteredListings.length / ITEMS_PER_PAGE);
  const paginatedListings = filteredListings.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const summary = useMemo(() => {
    const totalVolume = filteredListings.reduce((sum, item) => sum + item.price, 0);
    const avg = filteredListings.length ? Math.round(totalVolume / filteredListings.length) : 0;
    return { count: filteredListings.length, volume: totalVolume, average: avg };
  }, [filteredListings]);

  return (
    <div className="min-h-screen bg-[#fbfbfd]">
      {/* Header */}
      <header className="glass border-b border-white/20 sticky top-0 z-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-14 items-center justify-between gap-4">
            <button onClick={onBack} className="inline-flex items-center gap-2 text-sm font-medium text-[#0071e3] hover:text-[#0077ED]">
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">На главную</span>
            </button>
            <div className="text-center">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#0071e3] font-semibold">Ямастер</p>
              <p className="text-sm font-semibold text-[#1d1d1f]">Биржа материалов и услуг</p>
            </div>
            <div className="flex items-center gap-2">
              {user && onOpenDashboard && (
                <button onClick={onOpenDashboard} className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-gray-200 px-3 py-1.5 text-xs font-medium text-[#1d1d1f] hover:bg-gray-50">
                  Мой кабинет
                </button>
              )}
              <button
                onClick={() => setShowNewModal(true)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1d1d1f] text-white px-4 py-1.5 text-xs font-semibold hover:bg-[#333] transition-colors"
              >
                <Plus className="w-3 h-3" />
                <span className="hidden sm:inline">Разместить</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="py-12 sm:py-16 bg-gradient-to-b from-white to-[#f5f5f7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#0071e3]/10 text-[#0071e3] px-4 py-1 text-xs font-semibold mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Биржа стройматериалов
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#1d1d1f] mb-4">
              Доска объявлений
              <br />
              <span className="bg-gradient-to-r from-[#0071e3] to-[#00c7ff] bg-clip-text text-transparent">СИП-рынка России</span>
            </h1>
            <p className="text-base sm:text-lg text-[#86868b] mb-6">
              Покупайте и продавайте панели, услуги, оборудование и готовые дома. Модерация, рейтинги продавцов и бонусы за активность.
            </p>
            <div className="flex flex-wrap gap-4 text-sm text-[#86868b]">
              <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4 text-[#34C759]" /> Модерация 1–2 ч</span>
              <span className="flex items-center gap-1"><TimerReset className="w-4 h-4 text-[#FF9500]" /> Обновление 15 мин</span>
              <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-[#0071e3]" /> Верификация</span>
            </div>
          </div>
          <div className="rounded-3xl bg-white border border-gray-100 p-6 shadow-xl grid grid-cols-2 gap-4">
            {[
              { label: 'Активных лотов', value: String(listings.length), sub: '+12 сегодня', icon: <Bookmark className="w-4 h-4" />, gradient: 'from-[#0071e3] to-[#00c7ff]' },
              { label: 'Заявок сегодня', value: '312', sub: 'Средний чек 1.8 млн', icon: <MessageCircle className="w-4 h-4" />, gradient: 'from-[#FF9500] to-[#FFCC00]' },
              { label: 'Продавцов', value: '452', sub: 'Рейтинг 4.9', icon: <Heart className="w-4 h-4" />, gradient: 'from-[#34C759] to-[#30D158]' },
              { label: 'Премиум', value: '92', sub: 'в топе выдачи', icon: <Star className="w-4 h-4" />, gradient: 'from-[#5856D6] to-[#AF52DE]' },
            ].map((card) => (
              <div key={card.label} className="rounded-2xl border border-gray-100 p-4">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.gradient} text-white flex items-center justify-center mb-3`}>{card.icon}</div>
                <div className="text-xs uppercase tracking-wide text-[#86868b] mb-1">{card.label}</div>
                <div className="text-2xl font-bold text-[#1d1d1f]">{card.value}</div>
                <div className="text-xs text-[#86868b] mt-1">{card.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filters bar */}
      <section className="border-y border-gray-100 bg-white sticky top-14 z-30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[200px] max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#86868b]" />
              <input
                type="text"
                placeholder="Поиск по объявлениям..."
                value={searchTerm}
                onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                className="w-full rounded-full bg-[#f5f5f7] pl-11 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0071e3]/20"
              />
            </div>
            <div className="flex gap-1.5 overflow-x-auto scrollbar-hide flex-1 min-w-[200px]">
              {listingCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => { setCategory(cat.id); setCurrentPage(1); }}
                  className={`whitespace-nowrap px-3 py-2 rounded-full text-xs font-semibold transition-all ${
                    category === cat.id ? 'bg-[#0071e3] text-white shadow-lg' : 'bg-[#f5f5f7] text-[#86868b] hover:bg-[#e8e8ed]'
                  }`}
                >{cat.label}</button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <div className="hidden lg:flex items-center gap-1 rounded-full bg-[#f5f5f7] px-1 py-1 text-xs font-semibold text-[#86868b]">
                {([
                  { id: 'latest' as SortOption, label: 'Новые' },
                  { id: 'priceAsc' as SortOption, label: 'Дешевле' },
                  { id: 'priceDesc' as SortOption, label: 'Дороже' },
                  { id: 'popular' as SortOption, label: 'Популярные' },
                ]).map((option) => (
                  <button
                    key={option.id}
                    onClick={() => { setSortBy(option.id); setCurrentPage(1); }}
                    className={`px-3 py-1 rounded-full transition-all ${sortBy === option.id ? 'bg-white text-[#0071e3] shadow' : 'hover:text-[#1d1d1f]'}`}
                  >{option.label}</button>
                ))}
              </div>
              <button
                onClick={() => setShowFilters((prev) => !prev)}
                className={`inline-flex items-center gap-1 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  showFilters ? 'bg-[#0071e3] text-white' : 'bg-[#f5f5f7] text-[#1d1d1f]'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Фильтры
                <Filter className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>

        {showFilters && (
          <div className="border-t border-gray-100 bg-[#f9f9fb]">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 grid md:grid-cols-4 gap-4 text-sm">
              <div className="rounded-2xl bg-white border border-gray-200 p-4">
                <label className="text-xs font-semibold text-[#86868b] mb-2 block">Цена, ₽</label>
                <div className="flex items-center gap-2">
                  <input type="number" min={PRICE_MIN} max={priceRange[1]} value={priceRange[0]}
                    onChange={(e) => { setPriceRange([Number(e.target.value) || PRICE_MIN, priceRange[1]]); setCurrentPage(1); }}
                    className="w-full rounded-xl border border-gray-200 px-3 py-1.5 text-sm focus:outline-none focus:border-[#0071e3]" />
                  <span className="text-xs text-[#86868b]">—</span>
                  <input type="number" min={priceRange[0]} max={PRICE_MAX} value={priceRange[1]}
                    onChange={(e) => { setPriceRange([priceRange[0], Number(e.target.value) || PRICE_MAX]); setCurrentPage(1); }}
                    className="w-full rounded-xl border border-gray-200 px-3 py-1.5 text-sm focus:outline-none focus:border-[#0071e3]" />
                </div>
              </div>
              <div className="rounded-2xl bg-white border border-gray-200 p-4">
                <label className="text-xs font-semibold text-[#86868b] mb-2 block">Город</label>
                <select value={cityFilter} onChange={(e) => { setCityFilter(e.target.value); setCurrentPage(1); }}
                  className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#0071e3] bg-white">
                  {cities.map((item) => (<option key={item} value={item}>{item === 'all' ? 'Все города' : item}</option>))}
                </select>
              </div>
              <div className="rounded-2xl bg-white border border-gray-200 p-4">
                <label className="text-xs font-semibold text-[#86868b] mb-2 block">Статус</label>
                <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
                  className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:border-[#0071e3] bg-white">
                  {statusFilters.map((item) => (<option key={item.id} value={item.id}>{item.label}</option>))}
                </select>
              </div>
              <div className="rounded-2xl bg-white border border-gray-200 p-4">
                <label className="text-xs font-semibold text-[#86868b] mb-2 block">Дополнительно</label>
                <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
                  <input type="checkbox" checked={verifiedOnly} onChange={(e) => { setVerifiedOnly(e.target.checked); setCurrentPage(1); }}
                    className="rounded border-[#0071e3] text-[#0071e3] accent-[#0071e3]" />
                  Только проверенные
                </label>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Stats */}
      <section className="py-4 bg-white border-b border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-6 text-sm">
            <span className="text-[#86868b]">Найдено: <strong className="text-[#1d1d1f]">{summary.count}</strong></span>
            <span className="text-[#86868b]">Объём: <strong className="text-[#1d1d1f]">{formatPrice(summary.volume)}</strong></span>
            <span className="text-[#86868b]">Средний: <strong className="text-[#1d1d1f]">{formatPrice(summary.average)}</strong></span>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#86868b]">
            <TrendingUp className="w-3.5 h-3.5 text-[#34C759]" />
            <span>Рынок СИП +12% за месяц</span>
          </div>
        </div>
      </section>

      {/* Listings grid */}
      <section className="py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {paginatedListings.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-gray-200 bg-white text-center py-16">
              <Search className="w-10 h-10 text-[#86868b]/30 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Ничего не найдено</h3>
              <p className="text-[#86868b]">Измените фильтры или поисковый запрос</p>
            </div>
          ) : (
            <>
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {paginatedListings.map((listing) => (
                  <ListingCard
                    key={listing.id}
                    listing={listing}
                    isFavorite={favorites.has(listing.id)}
                    onFavoriteToggle={() => toggleFavorite(listing.id)}
                    onSelect={() => setSelectedListing(listing)}
                  />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-10">
                  <button
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center text-[#86868b] hover:bg-[#f5f5f7] disabled:opacity-30"
                  ><ChevronLeft className="w-4 h-4" /></button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`w-10 h-10 rounded-xl text-sm font-semibold transition-all ${
                        page === currentPage
                          ? 'bg-[#0071e3] text-white shadow-lg'
                          : 'border border-gray-200 text-[#86868b] hover:bg-[#f5f5f7]'
                      }`}
                    >{page}</button>
                  ))}
                  <button
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center text-[#86868b] hover:bg-[#f5f5f7] disabled:opacity-30"
                  ><ChevronRight className="w-4 h-4" /></button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* User section */}
      {user && (
        <section className="py-12 bg-white border-t border-gray-100">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-gray-100 bg-gradient-to-r from-[#f5f5f7] to-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-[#0071e3] font-semibold">Мой кабинет</p>
                  <h3 className="text-2xl font-bold">Продавец {user.name}</h3>
                </div>
                <div className="flex gap-2">
                  {onOpenDashboard && (
                    <button onClick={onOpenDashboard} className="px-4 py-2 rounded-full bg-[#1d1d1f] text-white text-xs font-semibold">
                      Перейти в кабинет
                    </button>
                  )}
                  <button onClick={() => setShowNewModal(true)} className="px-4 py-2 rounded-full bg-white border border-gray-200 text-xs font-semibold text-[#1d1d1f]">
                    Новое объявление
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* FAB */}
      <div className="fixed bottom-5 right-5 z-40">
        <button
          onClick={() => setShowNewModal(true)}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0071e3] to-[#00c7ff] text-white px-6 py-3 text-sm font-semibold shadow-2xl hover:shadow-[0_8px_30px_rgba(0,113,227,0.4)] transition-shadow"
        >
          <Plus className="w-4 h-4" />
          Разместить объявление
        </button>
      </div>

      {/* Modals */}
      {selectedListing && (
        <ListingModal
          listing={selectedListing}
          isFavorite={favorites.has(selectedListing.id)}
          onFavoriteToggle={() => toggleFavorite(selectedListing.id)}
          onClose={() => setSelectedListing(null)}
        />
      )}
      {showNewModal && <NewListingModal onClose={() => setShowNewModal(false)} />}
    </div>
  );
}

/* === Listing Card === */
function ListingCard({ listing, isFavorite, onFavoriteToggle, onSelect }: {
  listing: Listing; isFavorite: boolean; onFavoriteToggle: () => void; onSelect: () => void;
}) {
  return (
    <article
      className="group rounded-3xl bg-white border border-gray-100 overflow-hidden transition-all hover:shadow-2xl hover:-translate-y-1 cursor-pointer"
      onClick={onSelect}
    >
      <div className="relative h-48 overflow-hidden">
        <img src={listing.images[0]} alt={listing.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
          {listing.status && (
            <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2.5 py-1 rounded-full border backdrop-blur-sm ${badgeStyles[listing.status]}`}>
              {listing.status === 'featured' ? '🔥 Топ' : listing.status === 'hot' ? '⚡️ Горячее' : listing.status === 'new' ? '✨ Новое' : '✔️ Продано'}
            </span>
          )}
          <button
            onClick={(e) => { e.stopPropagation(); onFavoriteToggle(); }}
            className={`w-8 h-8 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow-sm transition-colors ${isFavorite ? 'text-red-500' : 'text-gray-600 hover:text-red-400'}`}
          >
            <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
        </div>
        <div className="absolute bottom-3 left-3 flex gap-1.5">
          {listing.images.length > 1 && (
            <span className="inline-flex items-center gap-1 bg-black/50 backdrop-blur text-white text-[10px] font-medium rounded-full px-2 py-0.5">
              <ImageIcon className="w-2.5 h-2.5" />
              {listing.images.length}
            </span>
          )}
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[11px] text-[#86868b] flex items-center gap-1">
            <MapPin className="w-3 h-3" />{listing.city}
          </span>
          <span className="text-[11px] text-[#86868b] flex items-center gap-1">
            <Clock className="w-3 h-3" />{listing.postedAt}
          </span>
        </div>
        <h3 className="text-sm font-semibold mb-1.5 text-[#1d1d1f] line-clamp-2 leading-snug">{listing.title}</h3>
        <p className="text-lg font-bold text-[#0071e3] mb-3">{formatPrice(listing.price, listing.unit)}</p>
        <div className="flex flex-wrap gap-1.5 mb-3">
          {listing.specs.slice(0, 3).map((spec) => (
            <span key={spec} className="text-[10px] font-medium bg-[#f5f5f7] text-[#86868b] px-2 py-0.5 rounded-full">{spec}</span>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-gray-50 pt-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#0071e3]/20 to-[#00c7ff]/20 flex items-center justify-center text-[10px] font-bold text-[#0071e3]">
              {listing.seller.avatar}
            </div>
            <div>
              <p className="text-xs font-semibold text-[#1d1d1f] flex items-center gap-1">
                {listing.seller.name.length > 16 ? listing.seller.name.slice(0, 16) + '…' : listing.seller.name}
                {listing.seller.verified && <ShieldCheck className="w-3 h-3 text-[#34C759]" />}
              </p>
              <p className="text-[10px] text-[#86868b] flex items-center gap-0.5">
                <Star className="w-2.5 h-2.5 text-[#FFD700]" />{listing.seller.rating.toFixed(1)}
              </p>
            </div>
          </div>
          <div className="text-right text-[10px] text-[#86868b] space-y-0.5">
            <p className="flex items-center gap-1 justify-end"><Eye className="w-3 h-3" />{listing.views}</p>
            <p className="flex items-center gap-1 justify-end"><MessageCircle className="w-3 h-3" />{listing.inquiries}</p>
          </div>
        </div>
      </div>
    </article>
  );
}

/* === Listing Modal === */
function ListingModal({ listing, isFavorite, onFavoriteToggle, onClose }: {
  listing: Listing; isFavorite: boolean; onFavoriteToggle: () => void; onClose: () => void;
}) {
  const [activeImage, setActiveImage] = useState(0);
  const [showContact, setShowContact] = useState(false);
  const images = listing.images.length ? listing.images : ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80'];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 sticky top-0 bg-white/95 backdrop-blur z-10 rounded-t-3xl">
          <div className="min-w-0 flex-1 mr-4">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#0071e3] font-semibold">Объявление #{listing.id}</p>
            <h3 className="text-lg font-bold truncate">{listing.title}</h3>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <button onClick={onFavoriteToggle}
              className={`w-9 h-9 rounded-full border flex items-center justify-center ${isFavorite ? 'border-red-200 text-red-500' : 'border-gray-200 text-[#86868b]'}`}>
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
            <button className="w-9 h-9 rounded-full bg-[#f5f5f7] flex items-center justify-center" onClick={onClose}>
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 p-6">
          {/* Images */}
          <div>
            <div className="relative h-64 sm:h-72 rounded-2xl overflow-hidden bg-[#f5f5f7]">
              <img src={images[activeImage]} alt={listing.title} className="w-full h-full object-cover" loading="lazy" />
              {images.length > 1 && (
                <>
                  <button onClick={() => setActiveImage((prev) => (prev > 0 ? prev - 1 : images.length - 1))}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/80 backdrop-blur text-[#1d1d1f] flex items-center justify-center shadow">
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button onClick={() => setActiveImage((prev) => (prev < images.length - 1 ? prev + 1 : 0))}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/80 backdrop-blur text-[#1d1d1f] flex items-center justify-center shadow">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}
              <div className="absolute bottom-3 right-3 bg-black/50 backdrop-blur text-white text-xs font-medium rounded-full px-3 py-1">
                {activeImage + 1} / {images.length}
              </div>
            </div>
            {images.length > 1 && (
              <div className="flex gap-2 mt-3">
                {images.map((image, idx) => (
                  <button key={idx} onClick={() => setActiveImage(idx)}
                    className={`h-14 flex-1 rounded-xl overflow-hidden border-2 transition-all ${idx === activeImage ? 'border-[#0071e3] shadow-md' : 'border-transparent opacity-60 hover:opacity-100'}`}>
                    <img src={image} alt="thumb" className="w-full h-full object-cover" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="space-y-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <MapPin className="w-4 h-4 text-[#86868b]" />
                <span className="text-sm text-[#86868b]">{listing.city}</span>
                <span className="text-sm text-[#86868b]">·</span>
                <span className="text-sm text-[#86868b]">{listing.postedAt}</span>
              </div>
              <p className="text-3xl font-bold text-[#0071e3]">{formatPrice(listing.price, listing.unit)}</p>
            </div>

            <p className="text-sm text-[#1d1d1f]/80 leading-relaxed">{listing.description}</p>

            <div className="grid grid-cols-2 gap-2">
              {listing.specs.map((spec) => (
                <div key={spec} className="rounded-xl bg-[#f5f5f7] px-3 py-2 text-xs text-[#1d1d1f]/70">{spec}</div>
              ))}
            </div>

            {listing.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {listing.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-medium bg-[#0071e3]/5 text-[#0071e3] px-2 py-0.5 rounded-full">#{tag}</span>
                ))}
              </div>
            )}

            {/* Seller */}
            <div className="rounded-2xl border border-gray-100 p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0071e3]/20 to-[#00c7ff]/20 flex items-center justify-center text-sm font-bold text-[#0071e3]">
                  {listing.seller.avatar}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-[#1d1d1f] flex items-center gap-1">
                    {listing.seller.name}
                    {listing.seller.verified && <ShieldCheck className="w-4 h-4 text-[#34C759]" />}
                  </p>
                  <div className="flex items-center gap-3 text-xs text-[#86868b]">
                    <span className="flex items-center gap-1"><Star className="w-3 h-3 text-[#FFD700]" />{listing.seller.rating.toFixed(1)}</span>
                    <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{listing.views} просм.</span>
                    <span className="flex items-center gap-1"><MessageCircle className="w-3 h-3" />{listing.inquiries} запр.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowContact(!showContact)}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#0071e3] text-white py-3.5 text-sm font-semibold hover:bg-[#0077ED] transition-colors shadow-lg shadow-[#0071e3]/25"
              >
                <Phone className="w-4 h-4" />
                {showContact ? '+7 (999) 123-45-67' : 'Показать телефон'}
              </button>
              <button className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl border border-gray-200 py-3.5 text-sm font-semibold text-[#1d1d1f] hover:bg-[#f5f5f7] transition-colors">
                <Send className="w-4 h-4" />
                Написать
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#86868b]">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>Будьте осторожны при предоплате. Проверяйте товар при получении.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* === New Listing Modal with image compression and avatar selection === */
function NewListingModal({ onClose }: { onClose: () => void }) {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [compressedImages, setCompressedImages] = useState<CompressedImage[]>([]);
  const [compressing, setCompressing] = useState(false);
  const [selectedAvatar, setSelectedAvatar] = useState<AvatarOption | null>(null);
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const handleImageUpload = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setCompressing(true);
    try {
      const results = await compressMultipleImages(files, 60, 10);
      setCompressedImages(prev => [...prev, ...results].slice(0, 10));
    } catch (err) {
      console.error('Compression failed:', err);
    }
    setCompressing(false);
    e.target.value = '';
  }, []);

  const removeImage = (index: number) => {
    setCompressedImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 1500);
  };

  if (sent) {
    return (
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4" onClick={onClose}>
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
        <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md p-10 text-center" onClick={(e) => e.stopPropagation()}>
          <div className="w-20 h-20 rounded-full bg-[#34C759]/10 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-[#34C759]" />
          </div>
          <h3 className="text-2xl font-bold mb-2">Объявление отправлено!</h3>
          <p className="text-[#86868b] mb-6">Модерация займёт 1–2 часа. Вы получите уведомление на email.</p>
          <button onClick={onClose} className="rounded-full bg-[#0071e3] px-8 py-3 text-sm font-semibold text-white">
            Готово
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 sticky top-0 bg-white z-10 rounded-t-3xl">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#0071e3] font-semibold">Биржа Ямастер</p>
            <h3 className="text-lg font-bold">Новое объявление</h3>
          </div>
          <button className="w-8 h-8 rounded-full bg-[#f5f5f7] flex items-center justify-center" onClick={onClose}>
            <X className="w-4 h-4" />
          </button>
        </div>

        <form className="p-6 space-y-5" onSubmit={handleSubmit}>
          {/* Avatar picker */}
          <div>
            <label className="text-xs font-semibold text-[#86868b] mb-2 block">Ваш аватар</label>
            <button
              type="button"
              onClick={() => setShowAvatarPicker(!showAvatarPicker)}
              className="inline-flex items-center gap-3 rounded-2xl border border-gray-200 p-3 hover:bg-[#f5f5f7] transition-colors"
            >
              {selectedAvatar ? (
                <img src={selectedAvatar.svg} alt={selectedAvatar.name} className="w-12 h-12 rounded-full" />
              ) : (
                <div className="w-12 h-12 rounded-full bg-[#f5f5f7] flex items-center justify-center text-[#86868b]">
                  <Sparkles className="w-5 h-5" />
                </div>
              )}
              <div className="text-left">
                <p className="text-sm font-medium">{selectedAvatar ? selectedAvatar.name : 'Выбрать аватар'}</p>
                <p className="text-[10px] text-[#86868b]">10 стилей в стиле OKX</p>
              </div>
            </button>

            {showAvatarPicker && (
              <div className="mt-3 grid grid-cols-5 gap-3 p-4 rounded-2xl bg-[#f5f5f7] border border-gray-200">
                {avatarOptions.map((avatar) => (
                  <button
                    key={avatar.id}
                    type="button"
                    onClick={() => { setSelectedAvatar(avatar); setShowAvatarPicker(false); }}
                    className={`flex flex-col items-center gap-1.5 p-2 rounded-xl transition-all ${
                      selectedAvatar?.id === avatar.id
                        ? 'bg-white shadow-lg border border-[#0071e3] scale-105'
                        : 'hover:bg-white hover:shadow border border-transparent'
                    }`}
                  >
                    <img src={avatar.svg} alt={avatar.name} className="w-12 h-12 rounded-full" />
                    <span className="text-[10px] font-medium text-[#86868b]">{avatar.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-[#86868b] mb-1.5 block">Категория *</label>
              <select required className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:border-[#0071e3] bg-white">
                <option value="">Выберите...</option>
                {listingCategories.slice(1).map((cat) => (<option key={cat.id} value={cat.id}>{cat.label}</option>))}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-[#86868b] mb-1.5 block">Город *</label>
              <input type="text" placeholder="Москва" required
                className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:border-[#0071e3]" />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-[#86868b] mb-1.5 block">Название *</label>
            <input type="text" placeholder="СИП-панели 150 мм партия 100 шт." required
              className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:border-[#0071e3]" />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-[#86868b] mb-1.5 block">Цена *</label>
              <input type="number" min={1} placeholder="150000" required
                className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:border-[#0071e3]" />
            </div>
            <div>
              <label className="text-xs font-semibold text-[#86868b] mb-1.5 block">Единица</label>
              <select className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:border-[#0071e3] bg-white">
                <option>₽</option><option>₽/м²</option><option>₽/шт</option><option>₽/м³</option><option>₽/смена</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-[#86868b] mb-1.5 block">Описание *</label>
            <textarea placeholder="Подробно опишите товар или услугу..."
              className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:border-[#0071e3]"
              rows={4} required />
          </div>

          <div>
            <label className="text-xs font-semibold text-[#86868b] mb-1.5 block">Характеристики</label>
            <input type="text" placeholder="Толщина 150 мм, ОСП-12, Гарантия 25 лет (через запятую)"
              className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:border-[#0071e3]" />
          </div>

          {/* Image uploader with compression */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-[#86868b]">Фотографии (до 10)</label>
              <span className="text-[10px] text-[#86868b]">Автосжатие до 60 КБ в WebP</span>
            </div>

            {compressedImages.length > 0 && (
              <div className="grid grid-cols-5 gap-2 mb-3">
                {compressedImages.map((img, idx) => (
                  <div key={idx} className="relative group rounded-xl overflow-hidden border border-gray-200 aspect-square">
                    <img src={img.dataUrl} alt={`Фото ${idx + 1}`} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center gap-1 opacity-0 group-hover:opacity-100">
                      <button type="button" onClick={() => setPreviewImage(img.dataUrl)}
                        className="w-7 h-7 rounded-full bg-white/90 flex items-center justify-center">
                        <ZoomIn className="w-3 h-3" />
                      </button>
                      <button type="button" onClick={() => removeImage(idx)}
                        className="w-7 h-7 rounded-full bg-red-500/90 text-white flex items-center justify-center">
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-[8px] px-1 py-0.5 text-center">
                      {formatFileSize(img.compressedSize)} · {img.format} · −{img.savings}%
                    </div>
                  </div>
                ))}
              </div>
            )}

            <label className={`flex items-center justify-center gap-3 border-2 border-dashed rounded-xl px-4 py-6 text-sm cursor-pointer transition-colors ${
              compressing ? 'border-[#0071e3] bg-[#0071e3]/5' : 'border-gray-300 hover:border-[#0071e3] hover:bg-[#f5f5f7]'
            }`}>
              {compressing ? (
                <>
                  <div className="w-5 h-5 border-2 border-[#0071e3] border-t-transparent rounded-full animate-spin" />
                  <span className="text-[#0071e3] font-medium">Сжимаем изображения...</span>
                </>
              ) : (
                <>
                  <ImageIcon className="w-5 h-5 text-[#86868b]" />
                  <span className="text-[#86868b]">Нажмите для загрузки фото</span>
                </>
              )}
              <input type="file" multiple accept="image/*" className="hidden" onChange={handleImageUpload} disabled={compressing} />
            </label>
            <p className="text-[10px] text-[#86868b] mt-1.5">
              Поддерживаемые форматы: JPG, PNG, WebP. Автоматическая конвертация в WebP с сохранением качества.
            </p>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
            <button type="button" className="px-5 py-2.5 rounded-xl text-sm text-[#86868b] hover:bg-[#f5f5f7] transition-colors" onClick={onClose}>
              Отмена
            </button>
            <button type="submit" disabled={sending}
              className="px-6 py-2.5 rounded-xl bg-[#0071e3] text-sm font-semibold text-white shadow-lg shadow-[#0071e3]/25 hover:bg-[#0077ED] disabled:opacity-50 transition-all">
              {sending ? (
                <span className="inline-flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Отправляем...
                </span>
              ) : 'Отправить на модерацию'}
            </button>
          </div>
        </form>
      </div>

      {/* Image Preview Modal */}
      {previewImage && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4" onClick={() => setPreviewImage(null)}>
          <div className="absolute inset-0 bg-black/80" />
          <img src={previewImage} alt="Preview" className="relative max-w-full max-h-full rounded-2xl shadow-2xl" />
          <button onClick={() => setPreviewImage(null)} className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/20 backdrop-blur text-white flex items-center justify-center">
            <X className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
