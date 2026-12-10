import { useState } from 'react';
import { Trophy, Heart, MessageCircle, FileText, Percent, Crown, Medal, Award } from 'lucide-react';
import { leaderboardData, type LeaderboardUser } from '../data/users';

export function Leaderboard() {
  const [orderAmount, setOrderAmount] = useState(5000000);
  const top3 = leaderboardData.slice(0, 3);
  const rest = leaderboardData.slice(3);

  const formatMoney = (n: number) =>
    new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(n);

  const formatShort = (n: number) => {
    if (n >= 1000000) return `${(n / 1000000).toFixed(1)} млн`;
    if (n >= 1000) return `${(n / 1000).toFixed(0)} тыс`;
    return n.toString();
  };

  return (
    <div className="rounded-3xl bg-white border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#1d1d1f] to-[#2d2d2f] px-6 py-5 text-white">
        <div className="flex items-center gap-2 mb-1">
          <Trophy className="w-5 h-5 text-amber-400" />
          <h3 className="font-bold">ТОП-10 блогеров</h3>
        </div>
        <p className="text-xs text-white/50">
          Рейтинг авторов по количеству и качеству статей. Пишите — копите скидку!
        </p>
      </div>

      {/* Order Amount Slider */}
      <div className="px-6 py-4 bg-gradient-to-r from-[#0071e3]/5 to-[#00c7ff]/5 border-b border-gray-100">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-[#86868b]">Сумма заказа</span>
          <span className="text-sm font-bold text-[#0071e3]">{formatShort(orderAmount)} ₽</span>
        </div>
        <input
          type="range"
          min={2000000}
          max={20000000}
          step={100000}
          value={orderAmount}
          onChange={(e) => setOrderAmount(Number(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer accent-[#0071e3]"
        />
        <div className="flex justify-between text-[10px] text-[#86868b] mt-1">
          <span>2 млн ₽</span>
          <span>20 млн ₽</span>
        </div>
      </div>

      {/* Top 3 Podium */}
      <div className="bg-gradient-to-b from-[#f5f5f7] to-white px-6 pt-4 pb-8">
        <div className="grid grid-cols-3 gap-3 items-end">
          {/* 2nd place - Silver */}
          <PodiumCard user={top3[1]} place={2} orderAmount={orderAmount} formatMoney={formatMoney} />
          {/* 1st place - Gold */}
          <PodiumCard user={top3[0]} place={1} orderAmount={orderAmount} formatMoney={formatMoney} />
          {/* 3rd place - Bronze */}
          <PodiumCard user={top3[2]} place={3} orderAmount={orderAmount} formatMoney={formatMoney} />
        </div>
      </div>

      {/* Rest of leaderboard */}
      <div className="px-4 py-3 space-y-1">
        {rest.map((user) => (
          <LeaderboardRow key={user.id} user={user} />
        ))}
      </div>

      {/* Info */}
      <div className="px-6 py-4 bg-[#f5f5f7] border-t border-gray-100">
        <p className="text-[10px] text-[#86868b] text-center leading-relaxed">
          Скидка начисляется за каждые 10 статей (+1%) и за каждые 10 статей с ≥20 лайками или ≥10 комментариями (+0.5%).
          Максимальная скидка — 15%.
        </p>
      </div>
    </div>
  );
}

function PodiumCard({ user, place, orderAmount, formatMoney }: { user: LeaderboardUser; place: number; orderAmount: number; formatMoney: (n: number) => string }) {
  const discountAmount = Math.round(orderAmount * (user.discount / 100));

  const placeConfig = {
    1: {
      gradient: 'from-amber-300 via-yellow-400 to-amber-500',
      border: 'border-amber-400',
      shadow: 'shadow-amber-400/30',
      bg: 'bg-gradient-to-b from-amber-50 to-white',
      icon: <Crown className="w-5 h-5 text-amber-500 fill-amber-500" />,
      label: '🥇',
      size: 'w-16 h-16',
      textSize: 'text-lg',
      height: 'pt-4',
      medal: 'Золото',
      medalColor: 'text-amber-600 bg-amber-100',
    },
    2: {
      gradient: 'from-gray-300 via-gray-200 to-gray-400',
      border: 'border-gray-300',
      shadow: 'shadow-gray-400/20',
      bg: 'bg-gradient-to-b from-gray-50 to-white',
      icon: <Medal className="w-4 h-4 text-gray-500" />,
      label: '🥈',
      size: 'w-14 h-14',
      textSize: 'text-base',
      height: 'pt-8',
      medal: 'Серебро',
      medalColor: 'text-gray-600 bg-gray-100',
    },
    3: {
      gradient: 'from-orange-300 via-amber-600 to-orange-400',
      border: 'border-orange-300',
      shadow: 'shadow-orange-400/20',
      bg: 'bg-gradient-to-b from-orange-50 to-white',
      icon: <Award className="w-4 h-4 text-orange-600" />,
      label: '🥉',
      size: 'w-14 h-14',
      textSize: 'text-base',
      height: 'pt-8',
      medal: 'Бронза',
      medalColor: 'text-orange-700 bg-orange-100',
    },
  }[place]!;

  return (
    <div className={`${placeConfig.height} text-center`}>
      <div className={`relative rounded-2xl ${placeConfig.bg} border ${placeConfig.border} p-3 shadow-lg ${placeConfig.shadow} transition-all hover:-translate-y-1`}>
        {/* Place icon */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="text-2xl">{placeConfig.label}</span>
        </div>

        {/* Avatar */}
        <div className={`${placeConfig.size} rounded-xl bg-gradient-to-br ${placeConfig.gradient} flex items-center justify-center text-white font-bold mx-auto mb-2 shadow-md ${placeConfig.textSize}`}>
          {user.avatar}
        </div>

        {/* Name */}
        <p className="text-xs font-bold line-clamp-1 mb-1">{user.name}</p>

        {/* Medal badge */}
        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-semibold ${placeConfig.medalColor} mb-2`}>
          {placeConfig.icon}
          {placeConfig.medal}
        </span>

        {/* Discount */}
        <div className="rounded-xl bg-gradient-to-r from-[#0071e3]/10 to-[#00c7ff]/10 px-2 py-1.5 mb-1">
          <div className="flex items-center justify-center gap-1">
            <Percent className="w-3 h-3 text-[#0071e3]" />
            <span className="text-sm font-bold text-[#0071e3]">{user.discount}%</span>
          </div>
          <p className="text-[8px] text-[#86868b]">скидка</p>
        </div>

        {/* Money savings */}
        <div className="rounded-lg bg-green-50 border border-green-200/50 px-1.5 py-1 mb-2">
          <p className="text-[10px] font-bold text-green-700">{formatMoney(discountAmount)}</p>
          <p className="text-[7px] text-green-600/70">экономия</p>
        </div>

        {/* Stats */}
        <div className="flex justify-center gap-2 text-[9px] text-[#86868b]">
          <span className="flex items-center gap-0.5">
            <FileText className="w-2.5 h-2.5" />
            {user.articlesCount}
          </span>
          <span className="flex items-center gap-0.5">
            <Heart className="w-2.5 h-2.5" />
            {user.totalLikes}
          </span>
        </div>
      </div>
    </div>
  );
}

function LeaderboardRow({ user }: { user: LeaderboardUser }) {
  return (
    <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#f5f5f7] transition-colors group">
      {/* Rank */}
      <span className="w-6 h-6 rounded-lg bg-[#f5f5f7] group-hover:bg-white flex items-center justify-center text-xs font-bold text-[#86868b] flex-shrink-0">
        {user.rank}
      </span>

      {/* Avatar */}
      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0071e3]/20 to-[#00c7ff]/20 flex items-center justify-center text-xs font-bold text-[#0071e3] flex-shrink-0">
        {user.avatar}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium line-clamp-1">{user.name}</p>
        <div className="flex items-center gap-2 text-[10px] text-[#86868b]">
          <span className="flex items-center gap-0.5">
            <FileText className="w-2.5 h-2.5" />
            {user.articlesCount}
          </span>
          <span className="flex items-center gap-0.5">
            <Heart className="w-2.5 h-2.5" />
            {user.totalLikes}
          </span>
          <span className="flex items-center gap-0.5">
            <MessageCircle className="w-2.5 h-2.5" />
            {user.totalComments}
          </span>
        </div>
      </div>

      {/* Discount */}
      <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0071e3]/10 flex-shrink-0">
        <Percent className="w-3 h-3 text-[#0071e3]" />
        <span className="text-xs font-bold text-[#0071e3]">{user.discount}%</span>
      </div>
    </div>
  );
}

/* Compact version for blog sidebar */
export function LeaderboardCompact() {
  const [orderAmount, setOrderAmount] = useState(5000000);
  const top3 = leaderboardData.slice(0, 3);
  const rest = leaderboardData.slice(3, 10);

  const placeEmoji = ['🥇', '🥈', '🥉'];
  const placeGradients = [
    'from-amber-300 to-yellow-500',
    'from-gray-300 to-gray-400',
    'from-orange-300 to-amber-600',
  ];

  const formatShort = (n: number) => {
    if (n >= 1000000) return `${(n / 1000000).toFixed(1)} млн`;
    if (n >= 1000) return `${Math.round(n / 1000)} тыс`;
    return n.toString();
  };

  const formatMoney = (n: number) =>
    new Intl.NumberFormat('ru-RU').format(n) + ' ₽';

  return (
    <div className="rounded-3xl bg-white border border-gray-100 overflow-hidden">
      <div className="bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 px-5 py-4 text-white">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5" />
          <h3 className="font-bold text-sm">ТОП-10 блогеров</h3>
        </div>
        <p className="text-[10px] text-white/70 mt-0.5">Пишите статьи — копите скидку до 15%</p>
      </div>

      {/* Order Amount Slider */}
      <div className="px-4 py-3 bg-gradient-to-r from-[#0071e3]/5 to-[#00c7ff]/5 border-b border-gray-100">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[10px] font-medium text-[#86868b]">Сумма заказа</span>
          <span className="text-xs font-bold text-[#0071e3]">{formatShort(orderAmount)} ₽</span>
        </div>
        <input
          type="range"
          min={2000000}
          max={20000000}
          step={100000}
          value={orderAmount}
          onChange={(e) => setOrderAmount(Number(e.target.value))}
          className="w-full h-1.5 bg-gray-200 rounded-full appearance-none cursor-pointer accent-[#0071e3]"
        />
        <div className="flex justify-between text-[9px] text-[#86868b] mt-0.5">
          <span>2 млн</span>
          <span>20 млн</span>
        </div>
      </div>

      {/* Top 3 with special styling */}
      <div className="p-3 space-y-1">
        {top3.map((user, i) => {
          const discountAmount = Math.round(orderAmount * (user.discount / 100));
          return (
            <div
              key={user.id}
              className={`flex items-center gap-2.5 p-2.5 rounded-xl ${
                i === 0 ? 'bg-amber-50 border border-amber-200/50' :
                i === 1 ? 'bg-gray-50 border border-gray-200/50' :
                'bg-orange-50 border border-orange-200/50'
              }`}
            >
              <span className="text-lg flex-shrink-0">{placeEmoji[i]}</span>
              <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${placeGradients[i]} flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0`}>
                {user.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold line-clamp-1">{user.name}</p>
                <div className="flex items-center gap-1">
                  <span className="text-[10px] text-[#86868b]">{user.articlesCount} ст.</span>
                  <span className="text-[10px] font-bold text-green-600">−{formatMoney(discountAmount)}</span>
                </div>
              </div>
              <span className="text-xs font-bold text-[#0071e3] bg-[#0071e3]/10 px-2 py-0.5 rounded-md flex-shrink-0">
                {user.discount}%
              </span>
            </div>
          );
        })}
      </div>

      {/* 4-10 compact list */}
      <div className="px-3 pb-3 space-y-0.5">
        {rest.map((user) => (
          <div key={user.id} className="flex items-center gap-2 px-2.5 py-2 rounded-lg hover:bg-[#f5f5f7] transition-colors">
            <span className="w-5 text-[10px] font-bold text-[#86868b] text-center flex-shrink-0">
              {user.rank}
            </span>
            <div className="w-6 h-6 rounded-md bg-[#0071e3]/10 flex items-center justify-center text-[8px] font-bold text-[#0071e3] flex-shrink-0">
              {user.avatar}
            </div>
            <span className="text-xs flex-1 line-clamp-1">{user.name}</span>
            <span className="text-[10px] font-bold text-[#0071e3] flex-shrink-0">{user.discount}%</span>
          </div>
        ))}
      </div>

      <div className="px-4 py-3 bg-[#f5f5f7] border-t border-gray-100 text-center">
        <p className="text-[9px] text-[#86868b] leading-relaxed">
          10 статей = +1% скидки · 10 популярных = +0.5% бонус
        </p>
      </div>
    </div>
  );
}
