import { useState } from 'react';
import {
  ArrowLeft, Award, BarChart3, Bookmark, ChevronRight, Edit3,
  Eye, FileText, Heart, LogOut, MessageCircle, Percent, PenTool,
  Settings, Star, TrendingUp, Trophy, User, Zap, Gift, Target, Info,
  Package, Plus, ShieldCheck, Clock, AlertCircle
} from 'lucide-react';
import {
  type UserProfile, type UserArticle, calculateDiscount,
  getUserLevel, getUserLevelColor
} from '../data/users';
import { avatarOptions } from '../data/avatars';

interface UserDashboardProps {
  user: UserProfile;
  onBack: () => void;
  onLogout: () => void;
  onWriteArticle: () => void;
  onOpenListings?: () => void;
}

type Tab = 'overview' | 'articles' | 'marketplace' | 'discount' | 'settings';

export function UserDashboard({ user, onBack, onLogout, onWriteArticle, onOpenListings }: UserDashboardProps) {
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [avatarImage, setAvatarImage] = useState<string | null>(user.avatarImage ?? null);

  const { discount, breakdown } = calculateDiscount(user.articles);
  const level = getUserLevel(discount);
  const levelColor = getUserLevelColor(level);

  const publishedCount = user.articles.filter(a => a.status === 'published').length;
  const moderationCount = user.articles.filter(a => a.status === 'moderation').length;
  const totalLikes = user.articles.reduce((sum, a) => sum + a.likes, 0);
  const totalComments = user.articles.reduce((sum, a) => sum + a.comments, 0);
  const totalViews = user.articles.reduce((sum, a) => sum + a.views, 0);

  const tabs: { key: Tab; label: string; icon: React.ReactNode }[] = [
    { key: 'overview', label: 'Обзор', icon: <BarChart3 className="w-4 h-4" /> },
    { key: 'articles', label: 'Статьи', icon: <FileText className="w-4 h-4" /> },
    { key: 'marketplace', label: 'Объявления', icon: <Package className="w-4 h-4" /> },
    { key: 'discount', label: 'Скидка', icon: <Percent className="w-4 h-4" /> },
    { key: 'settings', label: 'Настройки', icon: <Settings className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#fbfbfd]">
      {/* Header */}
      <header className="glass border-b border-white/20 sticky top-0 z-40">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-14 items-center justify-between">
            <div className="flex items-center gap-3">
              <button onClick={onBack} className="p-2 rounded-lg hover:bg-black/5 transition-colors">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <span className="text-sm font-medium">Личный кабинет</span>
            </div>
            <button onClick={onLogout} className="inline-flex items-center gap-1.5 text-sm text-red-500 hover:text-red-600 transition-colors">
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Выйти</span>
            </button>
          </div>
        </div>
      </header>

      {/* Profile Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1d1d1f] to-[#2d2d2f]" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#0071e3] rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#00c7ff] rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
        </div>
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <div className="relative">
              {avatarImage ? (
                <img src={avatarImage} alt="Avatar" className="w-24 h-24 rounded-3xl object-cover shadow-xl" />
              ) : (
                <div className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${levelColor} flex items-center justify-center text-white text-2xl font-bold shadow-xl`}>
                  {user.avatar}
                </div>
              )}
              <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-white shadow-lg flex items-center justify-center">
                <span className="text-sm">{level === 'Легенда' ? '👑' : level === 'Эксперт' ? '💎' : level === 'Мастер' ? '⚡' : level === 'Автор' ? '✍️' : '🌱'}</span>
              </div>
            </div>
            <div className="text-center sm:text-left text-white flex-1">
              <h1 className="text-2xl font-bold mb-1">{user.name}</h1>
              <div className="flex flex-wrap items-center gap-3 justify-center sm:justify-start">
                <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r ${levelColor} text-xs font-semibold text-white shadow-md`}>
                  <Star className="w-3 h-3" />{level}
                </span>
                <span className="text-sm text-white/50">Зарегистрирован: {user.registeredDate}</span>
              </div>
              <div className="flex flex-wrap gap-6 mt-4 justify-center sm:justify-start">
                <div><p className="text-2xl font-bold text-[#00c7ff]">{discount}%</p><p className="text-xs text-white/50">Скидка</p></div>
                <div><p className="text-2xl font-bold">{publishedCount}</p><p className="text-xs text-white/50">Статей</p></div>
                <div><p className="text-2xl font-bold">{user.listings.length}</p><p className="text-xs text-white/50">Объявлений</p></div>
                <div><p className="text-2xl font-bold">{totalLikes}</p><p className="text-xs text-white/50">Лайков</p></div>
                <div><p className="text-2xl font-bold">{totalViews}</p><p className="text-xs text-white/50">Просмотров</p></div>
              </div>
            </div>
            <div className="flex flex-col gap-2 flex-shrink-0">
              <button onClick={onWriteArticle} className="inline-flex items-center gap-2 rounded-2xl bg-[#0071e3] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#0077ED] transition-colors shadow-lg shadow-[#0071e3]/30">
                <PenTool className="w-4 h-4" />Написать статью
              </button>
              {onOpenListings && (
                <button onClick={onOpenListings} className="inline-flex items-center gap-2 rounded-2xl bg-white/10 backdrop-blur px-5 py-2.5 text-sm font-medium text-white hover:bg-white/20 transition-colors border border-white/20">
                  <Plus className="w-4 h-4" />Новое объявление
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <div className="sticky top-14 z-30 bg-[#fbfbfd] border-b border-gray-200">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 py-2 overflow-x-auto scrollbar-hide">
            {tabs.map(tab => (
              <button key={tab.key} onClick={() => setActiveTab(tab.key)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                  activeTab === tab.key ? 'bg-[#0071e3] text-white shadow-md shadow-[#0071e3]/25' : 'text-[#86868b] hover:text-[#1d1d1f] hover:bg-gray-100'
                }`}>{tab.icon}{tab.label}
                {tab.key === 'marketplace' && user.listings.length > 0 && (
                  <span className="ml-1 w-5 h-5 rounded-full bg-white/20 text-[10px] font-bold flex items-center justify-center">{user.listings.length}</span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && (
          <OverviewTab user={user} onSwitchToArticles={() => setActiveTab('articles')} onSwitchToMarketplace={() => setActiveTab('marketplace')}
            discount={discount} level={level} publishedCount={publishedCount} moderationCount={moderationCount}
            totalLikes={totalLikes} totalComments={totalComments} totalViews={totalViews} breakdown={breakdown} />
        )}
        {activeTab === 'articles' && <ArticlesTab articles={user.articles} onWriteArticle={onWriteArticle} />}
        {activeTab === 'marketplace' && <MarketplaceTab listings={user.listings} onOpenMarketplace={onOpenListings} />}
        {activeTab === 'discount' && <DiscountTab discount={discount} breakdown={breakdown} articles={user.articles} />}
        {activeTab === 'settings' && <SettingsTab user={user} avatarImage={avatarImage} onAvatarChange={setAvatarImage} />}
      </div>
    </div>
  );
}

/* ====== Overview Tab ====== */
function OverviewTab({ user, discount, level, publishedCount, moderationCount, totalLikes, totalComments, totalViews, breakdown, onSwitchToArticles, onSwitchToMarketplace }: {
  user: UserProfile; discount: number; level: string; publishedCount: number; moderationCount: number;
  totalLikes: number; totalComments: number; totalViews: number; breakdown: ReturnType<typeof calculateDiscount>['breakdown'];
  onSwitchToArticles: () => void; onSwitchToMarketplace: () => void;
}) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={<FileText className="w-5 h-5" />} label="Опубликовано" value={publishedCount} color="blue" />
        <StatCard icon={<Heart className="w-5 h-5" />} label="Всего лайков" value={totalLikes} color="red" />
        <StatCard icon={<MessageCircle className="w-5 h-5" />} label="Комментариев" value={totalComments} color="green" />
        <StatCard icon={<Eye className="w-5 h-5" />} label="Просмотров" value={totalViews} color="purple" />
      </div>

      {/* Discount progress */}
      <div className="rounded-3xl bg-white border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2"><Gift className="w-5 h-5 text-[#0071e3]" /><h3 className="font-bold">Ваша скидка</h3></div>
          <span className="text-2xl font-bold text-[#0071e3]">{discount}%</span>
        </div>
        <div className="mb-4">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-[#86868b]">До следующего 1% (ещё {breakdown.articlesToNextBase} статей)</span>
            <span className="font-medium">{publishedCount}/{breakdown.nextBaseAt}</span>
          </div>
          <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-[#0071e3] to-[#00c7ff] rounded-full transition-all duration-1000" style={{ width: `${Math.min(100, (publishedCount / breakdown.nextBaseAt) * 100)}%` }} />
          </div>
        </div>
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-[#86868b]">До бонуса +0.5% (ещё {breakdown.qualifyingToNextBonus} качественных)</span>
            <span className="font-medium">{breakdown.qualifyingCount}/{breakdown.nextBonusAt}</span>
          </div>
          <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full transition-all duration-1000" style={{ width: `${Math.min(100, (breakdown.qualifyingCount / breakdown.nextBonusAt) * 100)}%` }} />
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid lg:grid-cols-2 gap-4">
        <button onClick={onSwitchToArticles} className="rounded-2xl bg-[#f5f5f7] hover:bg-white border border-gray-100 p-4 text-left flex items-center gap-3 transition-all hover:shadow-md">
          <div className="w-12 h-12 rounded-xl bg-[#0071e3]/10 flex items-center justify-center"><FileText className="w-5 h-5 text-[#0071e3]" /></div>
          <div><p className="text-sm font-semibold">Мои статьи</p><p className="text-xs text-[#86868b]">{publishedCount} опубликовано, {moderationCount} на модерации</p></div>
          <ChevronRight className="w-4 h-4 text-[#86868b] ml-auto" />
        </button>
        <button onClick={onSwitchToMarketplace} className="rounded-2xl bg-[#f5f5f7] hover:bg-white border border-gray-100 p-4 text-left flex items-center gap-3 transition-all hover:shadow-md">
          <div className="w-12 h-12 rounded-xl bg-[#34C759]/10 flex items-center justify-center"><Package className="w-5 h-5 text-[#34C759]" /></div>
          <div><p className="text-sm font-semibold">Мои объявления</p><p className="text-xs text-[#86868b]">{user.listings.length} объявлений на бирже</p></div>
          <ChevronRight className="w-4 h-4 text-[#86868b] ml-auto" />
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Badges */}
        <div className="rounded-3xl bg-white border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-4"><Award className="w-5 h-5 text-[#0071e3]" /><h3 className="font-bold">Достижения</h3></div>
          <div className="grid grid-cols-3 gap-3">
            {user.badges.map((badge, i) => (
              <div key={i} className={`text-center p-3 rounded-2xl transition-all ${badge.earned ? 'bg-[#0071e3]/5 border border-[#0071e3]/20' : 'bg-gray-50 opacity-40'}`}>
                <span className="text-2xl block mb-1">{badge.icon}</span>
                <p className="text-xs font-medium">{badge.label}</p>
              </div>
            ))}
          </div>
        </div>
        {/* Level */}
        <div className="rounded-3xl bg-white border border-gray-100 p-6">
          <div className="flex items-center gap-2 mb-4"><Trophy className="w-5 h-5 text-[#0071e3]" /><h3 className="font-bold">Уровень: {level}</h3></div>
          <div className="space-y-3">
            {[
              { name: 'Новичок', req: '0%', icon: '🌱' },
              { name: 'Автор', req: '1%+', icon: '✍️' },
              { name: 'Мастер', req: '3%+', icon: '⚡' },
              { name: 'Эксперт', req: '5%+', icon: '💎' },
              { name: 'Легенда', req: '10%+', icon: '👑' },
            ].map((l) => (
              <div key={l.name} className={`flex items-center gap-3 p-2 rounded-xl ${l.name === level ? 'bg-[#0071e3]/5' : ''}`}>
                <span className="text-lg">{l.icon}</span>
                <span className={`text-sm flex-1 ${l.name === level ? 'font-bold text-[#0071e3]' : 'text-[#86868b]'}`}>{l.name}</span>
                <span className="text-xs text-[#86868b]">{l.req}</span>
                {l.name === level && <Zap className="w-4 h-4 text-[#0071e3]" />}
              </div>
            ))}
          </div>
        </div>
      </div>

      {moderationCount > 0 && (
        <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0"><Edit3 className="w-5 h-5 text-amber-600" /></div>
          <div><p className="text-sm font-medium text-amber-800">{moderationCount} на модерации</p><p className="text-xs text-amber-600">Проверка занимает 24-48 часов</p></div>
        </div>
      )}
    </div>
  );
}

function StatCard({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: number; color: string }) {
  const colors: Record<string, string> = {
    blue: 'bg-[#0071e3]/10 text-[#0071e3]', red: 'bg-red-50 text-red-500',
    green: 'bg-green-50 text-green-600', purple: 'bg-purple-50 text-purple-600',
  };
  return (
    <div className="rounded-2xl bg-white border border-gray-100 p-5">
      <div className={`w-10 h-10 rounded-xl ${colors[color]} flex items-center justify-center mb-3`}>{icon}</div>
      <p className="text-2xl font-bold">{value.toLocaleString()}</p>
      <p className="text-xs text-[#86868b] mt-0.5">{label}</p>
    </div>
  );
}

/* ====== Articles Tab ====== */
function ArticlesTab({ articles, onWriteArticle }: { articles: UserArticle[]; onWriteArticle: () => void }) {
  const statusLabels: Record<string, { label: string; cls: string }> = {
    published: { label: 'Опубликована', cls: 'bg-green-100 text-green-700' },
    moderation: { label: 'На модерации', cls: 'bg-amber-100 text-amber-700' },
    draft: { label: 'Черновик', cls: 'bg-gray-100 text-gray-600' },
    rejected: { label: 'Отклонена', cls: 'bg-red-100 text-red-600' },
  };
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold">Мои статьи ({articles.length})</h3>
        <button onClick={onWriteArticle} className="inline-flex items-center gap-2 rounded-xl bg-[#0071e3] px-4 py-2 text-sm font-medium text-white hover:bg-[#0077ED]">
          <PenTool className="w-4 h-4" />Новая статья
        </button>
      </div>
      {articles.length === 0 ? (
        <div className="text-center py-16 rounded-3xl bg-white border border-gray-100">
          <FileText className="w-12 h-12 text-[#86868b]/30 mx-auto mb-4" />
          <h3 className="text-lg font-bold mb-2">Пока нет статей</h3>
          <p className="text-[#86868b] mb-4">Напишите первую статью и копите скидку!</p>
          <button onClick={onWriteArticle} className="inline-flex items-center gap-2 rounded-full bg-[#0071e3] px-6 py-3 text-sm font-medium text-white"><PenTool className="w-4 h-4" />Написать</button>
        </div>
      ) : (
        <div className="space-y-3">
          {articles.map(article => (
            <div key={article.id} className="rounded-2xl bg-white border border-gray-100 p-5 hover:shadow-md transition-all">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusLabels[article.status].cls}`}>{statusLabels[article.status].label}</span>
                    {article.qualifiesForBonus && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#0071e3]/10 text-[#0071e3] flex items-center gap-1"><Star className="w-2.5 h-2.5" />Бонусная</span>
                    )}
                  </div>
                  <h4 className="font-semibold mb-1 line-clamp-1">{article.title}</h4>
                  <p className="text-xs text-[#86868b]">{article.date}</p>
                </div>
                {article.status === 'published' && (
                  <div className="flex items-center gap-4 text-xs text-[#86868b] flex-shrink-0">
                    <span className="flex items-center gap-1"><Heart className="w-3.5 h-3.5" />{article.likes}</span>
                    <span className="flex items-center gap-1"><MessageCircle className="w-3.5 h-3.5" />{article.comments}</span>
                    <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" />{article.views}</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                )}
              </div>
              {article.status === 'published' && !article.qualifiesForBonus && (
                <div className="mt-3 pt-3 border-t border-gray-50">
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <div className="flex justify-between text-[10px] text-[#86868b] mb-1"><span>Лайки</span><span>{article.likes}/20</span></div>
                      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden"><div className="h-full bg-red-400 rounded-full" style={{ width: `${Math.min(100, (article.likes / 20) * 100)}%` }} /></div>
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between text-[10px] text-[#86868b] mb-1"><span>Комментарии</span><span>{article.comments}/10</span></div>
                      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden"><div className="h-full bg-green-400 rounded-full" style={{ width: `${Math.min(100, (article.comments / 10) * 100)}%` }} /></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ====== Marketplace Tab ====== */
function MarketplaceTab({ listings, onOpenMarketplace }: { listings: UserProfile['listings']; onOpenMarketplace?: () => void }) {
  const statusMap: Record<string, { label: string; icon: React.ReactNode; cls: string }> = {
    published: { label: 'Активно', icon: <ShieldCheck className="w-3 h-3" />, cls: 'bg-green-100 text-green-700' },
    moderation: { label: 'Модерация', icon: <Clock className="w-3 h-3" />, cls: 'bg-amber-100 text-amber-700' },
    draft: { label: 'Черновик', icon: <Edit3 className="w-3 h-3" />, cls: 'bg-gray-100 text-gray-600' },
    archived: { label: 'Архив', icon: <AlertCircle className="w-3 h-3" />, cls: 'bg-red-50 text-red-600' },
  };
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold">Мои объявления ({listings.length})</h3>
        <div className="flex gap-2">
          {onOpenMarketplace && (
            <button onClick={onOpenMarketplace} className="inline-flex items-center gap-1.5 rounded-xl bg-[#0071e3] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0077ED]">
              <Plus className="w-3 h-3" />Новое
            </button>
          )}
        </div>
      </div>
      {listings.length === 0 ? (
        <div className="text-center py-16 rounded-3xl bg-white border border-gray-100">
          <Bookmark className="w-12 h-12 text-[#86868b]/30 mx-auto mb-4" />
          <h3 className="text-lg font-bold mb-2">Нет объявлений</h3>
          <p className="text-[#86868b] mb-4">Разместите первое и получите заявки!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {listings.map((listing) => {
            const st = statusMap[listing.status];
            return (
              <div key={listing.id} className="rounded-2xl bg-white border border-gray-100 p-5 hover:shadow-md transition-all">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${st.cls}`}>{st.icon}{st.label}</span>
                      {listing.highlight && <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#FFD700]/10 text-[#B8860B]">⭐ ТОП</span>}
                    </div>
                    <h4 className="font-semibold mb-1 line-clamp-1">{listing.title}</h4>
                    <div className="flex items-center gap-3 text-xs text-[#86868b]">
                      <span>{listing.city}</span><span>{listing.date}</span>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-xl font-bold text-[#0071e3]">{new Intl.NumberFormat('ru-RU').format(listing.price)} ₽</p>
                    <div className="flex items-center gap-3 text-xs text-[#86868b] mt-1 justify-end">
                      <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{listing.views}</span>
                      <span className="flex items-center gap-1"><MessageCircle className="w-3 h-3" />{listing.inquiries}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Stats summary */}
      <div className="rounded-3xl bg-gradient-to-r from-[#f5f5f7] to-white border border-gray-100 p-6">
        <h4 className="font-bold mb-4 flex items-center gap-2"><TrendingUp className="w-5 h-5 text-[#0071e3]" />Статистика</h4>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-[#1d1d1f]">{listings.reduce((s, l) => s + l.views, 0)}</p>
            <p className="text-xs text-[#86868b]">Просмотров</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-[#1d1d1f]">{listings.reduce((s, l) => s + l.inquiries, 0)}</p>
            <p className="text-xs text-[#86868b]">Запросов</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-[#0071e3]">{listings.filter(l => l.status === 'published').length}</p>
            <p className="text-xs text-[#86868b]">Активных</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ====== Discount Tab ====== */
function DiscountTab({ discount, breakdown, articles }: {
  discount: number; breakdown: ReturnType<typeof calculateDiscount>['breakdown']; articles: UserArticle[];
}) {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-gradient-to-br from-[#0071e3] to-[#00c7ff] p-8 text-white text-center">
        <Gift className="w-10 h-10 mx-auto mb-3 opacity-80" />
        <p className="text-6xl font-bold mb-2">{discount}%</p>
        <p className="text-lg font-medium text-white/80">Ваша текущая скидка</p>
        <p className="text-sm text-white/60 mt-2">Действует на все заказы через Ямастер</p>
      </div>
      <div className="rounded-3xl bg-white border border-gray-100 p-6">
        <div className="flex items-center gap-2 mb-6"><Info className="w-5 h-5 text-[#0071e3]" /><h3 className="font-bold">Как работает</h3></div>
        <div className="space-y-6">
          <div className="rounded-2xl bg-[#0071e3]/5 border border-[#0071e3]/10 p-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#0071e3] flex items-center justify-center text-white flex-shrink-0"><Target className="w-5 h-5" /></div>
              <div>
                <h4 className="font-bold text-[#0071e3] mb-1">10 статей = +1%</h4>
                <p className="text-sm text-[#1d1d1f]/70">За каждые 10 опубликованных статей — 1% скидки.</p>
                <div className="mt-3">
                  <div className="flex justify-between text-sm mb-1"><span className="text-[#86868b]">Прогресс</span><span className="font-bold">{breakdown.totalPublished}/{breakdown.nextBaseAt}</span></div>
                  <div className="h-3 bg-[#0071e3]/10 rounded-full overflow-hidden"><div className="h-full bg-[#0071e3] rounded-full" style={{ width: `${Math.min(100, (breakdown.totalPublished / breakdown.nextBaseAt) * 100)}%` }} /></div>
                </div>
              </div>
            </div>
          </div>
          <div className="rounded-2xl bg-amber-50 border border-amber-200/50 p-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center text-white flex-shrink-0"><TrendingUp className="w-5 h-5" /></div>
              <div>
                <h4 className="font-bold text-amber-700 mb-1">10 популярных = +0.5%</h4>
                <p className="text-sm text-[#1d1d1f]/70">За каждые 10 статей с ≥20 лайков или ≥10 комментариев — бонус +0.5%.</p>
                <div className="mt-3">
                  <div className="flex justify-between text-sm mb-1"><span className="text-[#86868b]">Качественных</span><span className="font-bold">{breakdown.qualifyingCount}/{breakdown.nextBonusAt}</span></div>
                  <div className="h-3 bg-amber-200/50 rounded-full overflow-hidden"><div className="h-full bg-amber-500 rounded-full" style={{ width: `${Math.min(100, (breakdown.qualifyingCount / breakdown.nextBonusAt) * 100)}%` }} /></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="rounded-3xl bg-white border border-gray-100 p-6">
        <h3 className="font-bold mb-4 flex items-center gap-2"><BarChart3 className="w-5 h-5 text-[#0071e3]" />Детализация</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 rounded-xl bg-[#f5f5f7]"><span className="text-sm text-[#86868b]">Базовая ({breakdown.baseTens}×10)</span><span className="font-bold text-[#0071e3]">+{breakdown.baseDiscount}%</span></div>
          <div className="flex items-center justify-between p-3 rounded-xl bg-[#f5f5f7]"><span className="text-sm text-[#86868b]">Бонус ({breakdown.bonusTens}×10)</span><span className="font-bold text-amber-500">+{breakdown.bonusDiscount}%</span></div>
          <div className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-[#0071e3]/5 to-[#00c7ff]/5 border border-[#0071e3]/10"><span className="text-sm font-semibold">Итого</span><span className="text-xl font-bold text-[#0071e3]">{discount}%</span></div>
        </div>
      </div>
      <div className="rounded-3xl bg-white border border-gray-100 p-6">
        <h3 className="font-bold mb-4 flex items-center gap-2"><Star className="w-5 h-5 text-amber-500" />Бонусные статьи</h3>
        {articles.filter(a => a.qualifiesForBonus).length === 0 ? (
          <p className="text-sm text-[#86868b] text-center py-6">Пока нет статей с ≥20 лайками или ≥10 комментариями.</p>
        ) : (
          <div className="space-y-2">
            {articles.filter(a => a.qualifiesForBonus).map(a => (
              <div key={a.id} className="flex items-center justify-between p-3 rounded-xl bg-amber-50/50">
                <span className="text-sm font-medium flex-1 mr-3 line-clamp-1">{a.title}</span>
                <div className="flex items-center gap-3 text-xs text-[#86868b] flex-shrink-0">
                  <span className="flex items-center gap-1"><Heart className="w-3 h-3" />{a.likes}</span>
                  <span className="flex items-center gap-1"><MessageCircle className="w-3 h-3" />{a.comments}</span>
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ====== Settings Tab with Avatar Selection ====== */
function SettingsTab({ user, avatarImage, onAvatarChange }: { user: UserProfile; avatarImage: string | null; onAvatarChange: (url: string | null) => void }) {
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);
  return (
    <div className="space-y-6">
      {/* Avatar selection */}
      <div className="rounded-3xl bg-white border border-gray-100 p-6">
        <h3 className="font-bold mb-4 flex items-center gap-2"><User className="w-5 h-5 text-[#0071e3]" />Аватар профиля</h3>
        <div className="flex items-center gap-4 mb-4">
          {avatarImage ? (
            <img src={avatarImage} alt="Avatar" className="w-16 h-16 rounded-2xl object-cover shadow-md" />
          ) : (
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0071e3] to-[#00c7ff] flex items-center justify-center text-white text-xl font-bold shadow-md">
              {user.avatar}
            </div>
          )}
          <div>
            <button onClick={() => setShowAvatarPicker(!showAvatarPicker)} className="text-sm font-medium text-[#0071e3] hover:underline">
              {showAvatarPicker ? 'Скрыть выбор' : 'Выбрать аватар'}
            </button>
            {avatarImage && (
              <button onClick={() => onAvatarChange(null)} className="block text-xs text-red-500 hover:underline mt-1">Сбросить</button>
            )}
          </div>
        </div>
        {showAvatarPicker && (
          <div className="grid grid-cols-5 gap-3 p-4 rounded-2xl bg-[#f5f5f7]">
            {avatarOptions.map((avatar) => (
              <button key={avatar.id} onClick={() => { onAvatarChange(avatar.svg); setShowAvatarPicker(false); }}
                className={`flex flex-col items-center gap-1.5 p-3 rounded-xl transition-all ${
                  avatarImage === avatar.svg ? 'bg-white shadow-lg border-2 border-[#0071e3] scale-105' : 'hover:bg-white hover:shadow border-2 border-transparent'
                }`}>
                <img src={avatar.svg} alt={avatar.name} className="w-14 h-14 rounded-full" />
                <span className="text-[10px] font-medium text-[#86868b]">{avatar.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="rounded-3xl bg-white border border-gray-100 p-6">
        <h3 className="font-bold mb-6 flex items-center gap-2"><User className="w-5 h-5 text-[#0071e3]" />Личные данные</h3>
        <div className="space-y-4">
          <div>
            <label className="text-xs font-medium text-[#86868b] mb-1 block">Имя</label>
            <input type="text" defaultValue={user.name} className="w-full px-4 py-3 rounded-xl bg-[#f5f5f7] border border-transparent text-sm focus:outline-none focus:border-[#0071e3] focus:bg-white transition-all" />
          </div>
          <div>
            <label className="text-xs font-medium text-[#86868b] mb-1 block">E-mail</label>
            <input type="email" defaultValue={user.email || 'user@example.com'} className="w-full px-4 py-3 rounded-xl bg-[#f5f5f7] border border-transparent text-sm focus:outline-none focus:border-[#0071e3] focus:bg-white transition-all" />
          </div>
          <div>
            <label className="text-xs font-medium text-[#86868b] mb-1 block">Телефон</label>
            <input type="tel" defaultValue={user.phone || '+7 (999) 123-45-67'} className="w-full px-4 py-3 rounded-xl bg-[#f5f5f7] border border-transparent text-sm focus:outline-none focus:border-[#0071e3] focus:bg-white transition-all" />
          </div>
          <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0071e3] px-6 py-3 text-sm font-medium text-white hover:bg-[#0077ED] transition-colors">Сохранить</button>
        </div>
      </div>

      <div className="rounded-3xl bg-white border border-gray-100 p-6">
        <h3 className="font-bold mb-4 flex items-center gap-2"><Settings className="w-5 h-5 text-[#0071e3]" />Уведомления</h3>
        <div className="space-y-3">
          {['Новые комментарии к статьям', 'Лайки на статьи', 'Запросы по объявлениям', 'Результат модерации', 'Новости Ямастер'].map((item) => (
            <label key={item} className="flex items-center justify-between p-3 rounded-xl hover:bg-[#f5f5f7] transition-colors cursor-pointer">
              <span className="text-sm">{item}</span>
              <input type="checkbox" defaultChecked className="w-4 h-4 accent-[#0071e3] rounded" />
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
