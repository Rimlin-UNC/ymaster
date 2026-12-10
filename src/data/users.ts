export interface UserListing {
  id: number;
  title: string;
  category: string;
  city: string;
  price: number;
  status: 'draft' | 'published' | 'moderation' | 'archived';
  views: number;
  inquiries: number;
  date: string;
  highlight?: boolean;
}

export interface UserProfile {
  id: number;
  name: string;
  avatar: string;
  avatarImage?: string | null;
  avatarId?: string | null;
  email?: string;
  phone?: string;
  registeredDate: string;
  articlesCount: number;
  totalLikes: number;
  totalComments: number;
  totalViews: number;
  discount: number;
  level: string;
  articles: UserArticle[];
  listings: UserListing[];
  badges: Badge[];
}

export interface UserArticle {
  id: number;
  title: string;
  status: 'published' | 'moderation' | 'draft' | 'rejected';
  date: string;
  likes: number;
  comments: number;
  views: number;
  qualifiesForBonus: boolean; // ≥20 likes OR ≥10 comments
}

export interface Badge {
  icon: string;
  label: string;
  description: string;
  earned: boolean;
}

export interface LeaderboardUser {
  id: number;
  name: string;
  avatar: string;
  articlesCount: number;
  totalLikes: number;
  totalComments: number;
  discount: number;
  rank: number;
  qualifiedBonusArticles: number;
}

// Calculate discount based on rules:
// First 10 articles = 1% per 10 articles
// Additional 10 articles with ≥20 likes OR ≥10 comments = +0.5%
export function calculateDiscount(articles: UserArticle[]): { discount: number; breakdown: DiscountBreakdown } {
  const publishedArticles = articles.filter(a => a.status === 'published');
  const totalPublished = publishedArticles.length;

  // Base discount: 1% for every 10 articles
  const baseTens = Math.floor(totalPublished / 10);
  const baseDiscount = baseTens * 1;

  // Bonus discount: +0.5% for every 10 qualifying articles (≥20 likes OR ≥10 comments)
  const qualifyingArticles = publishedArticles.filter(a => a.likes >= 20 || a.comments >= 10);
  const bonusTens = Math.floor(qualifyingArticles.length / 10);
  const bonusDiscount = bonusTens * 0.5;

  const totalDiscount = Math.min(baseDiscount + bonusDiscount, 15); // Cap at 15%

  return {
    discount: totalDiscount,
    breakdown: {
      totalPublished,
      baseTens,
      baseDiscount,
      qualifyingCount: qualifyingArticles.length,
      bonusTens,
      bonusDiscount,
      totalDiscount,
      nextBaseAt: (baseTens + 1) * 10,
      nextBonusAt: (bonusTens + 1) * 10,
      articlesToNextBase: Math.max(0, (baseTens + 1) * 10 - totalPublished),
      qualifyingToNextBonus: Math.max(0, (bonusTens + 1) * 10 - qualifyingArticles.length),
    },
  };
}

export interface DiscountBreakdown {
  totalPublished: number;
  baseTens: number;
  baseDiscount: number;
  qualifyingCount: number;
  bonusTens: number;
  bonusDiscount: number;
  totalDiscount: number;
  nextBaseAt: number;
  nextBonusAt: number;
  articlesToNextBase: number;
  qualifyingToNextBonus: number;
}

export function getUserLevel(discount: number): string {
  if (discount >= 10) return 'Легенда';
  if (discount >= 5) return 'Эксперт';
  if (discount >= 3) return 'Мастер';
  if (discount >= 1) return 'Автор';
  return 'Новичок';
}

export function getUserLevelColor(level: string): string {
  switch (level) {
    case 'Легенда': return 'from-yellow-400 to-amber-500';
    case 'Эксперт': return 'from-purple-500 to-indigo-500';
    case 'Мастер': return 'from-[#0071e3] to-[#00c7ff]';
    case 'Автор': return 'from-green-500 to-emerald-500';
    default: return 'from-gray-400 to-gray-500';
  }
}

// Top 10 bloggers leaderboard data
export const leaderboardData: LeaderboardUser[] = [
  {
    id: 1,
    name: 'Алексей Строителев',
    avatar: 'АС',
    articlesCount: 34,
    totalLikes: 1247,
    totalComments: 189,
    discount: 4.5,
    rank: 1,
    qualifiedBonusArticles: 18,
  },
  {
    id: 2,
    name: 'Марина Архитектова',
    avatar: 'МА',
    articlesCount: 28,
    totalLikes: 980,
    totalComments: 156,
    discount: 3.5,
    rank: 2,
    qualifiedBonusArticles: 14,
  },
  {
    id: 3,
    name: 'Дмитрий Панелёв',
    avatar: 'ДП',
    articlesCount: 25,
    totalLikes: 876,
    totalComments: 134,
    discount: 3,
    rank: 3,
    qualifiedBonusArticles: 12,
  },
  {
    id: 4,
    name: 'Екатерина Домова',
    avatar: 'ЕД',
    articlesCount: 22,
    totalLikes: 765,
    totalComments: 98,
    discount: 2.5,
    rank: 4,
    qualifiedBonusArticles: 10,
  },
  {
    id: 5,
    name: 'Сергей Фундаментов',
    avatar: 'СФ',
    articlesCount: 19,
    totalLikes: 623,
    totalComments: 87,
    discount: 1.5,
    rank: 5,
    qualifiedBonusArticles: 8,
  },
  {
    id: 6,
    name: 'Ольга Теплова',
    avatar: 'ОТ',
    articlesCount: 17,
    totalLikes: 534,
    totalComments: 76,
    discount: 1,
    rank: 6,
    qualifiedBonusArticles: 6,
  },
  {
    id: 7,
    name: 'Виктор Кровельщик',
    avatar: 'ВК',
    articlesCount: 15,
    totalLikes: 412,
    totalComments: 65,
    discount: 1,
    rank: 7,
    qualifiedBonusArticles: 5,
  },
  {
    id: 8,
    name: 'Анна Дизайнова',
    avatar: 'АД',
    articlesCount: 13,
    totalLikes: 387,
    totalComments: 54,
    discount: 1,
    rank: 8,
    qualifiedBonusArticles: 4,
  },
  {
    id: 9,
    name: 'Николай Монтажников',
    avatar: 'НМ',
    articlesCount: 11,
    totalLikes: 298,
    totalComments: 43,
    discount: 1,
    rank: 9,
    qualifiedBonusArticles: 3,
  },
  {
    id: 10,
    name: 'Ирина Уютова',
    avatar: 'ИУ',
    articlesCount: 10,
    totalLikes: 256,
    totalComments: 38,
    discount: 1,
    rank: 10,
    qualifiedBonusArticles: 2,
  },
];

// Demo user profile (for when user logs in)
export function createDemoUserProfile(name: string): UserProfile {
  return {
    id: 100,
    name,
    avatar: name.split(' ').map(n => n[0]).join('').slice(0, 2),
    avatarImage: undefined,
    avatarId: null,
    registeredDate: new Date().toLocaleDateString('ru-RU'),
    articlesCount: 3,
    totalLikes: 47,
    totalComments: 12,
    totalViews: 890,
    discount: 0,
    level: 'Новичок',
    articles: [
      {
        id: 201,
        title: 'Мой первый опыт строительства из СИП-панелей',
        status: 'published',
        date: '15 января 2025',
        likes: 23,
        comments: 8,
        views: 456,
        qualifiesForBonus: true,
      },
      {
        id: 202,
        title: 'Как мы выбирали участок для СИП-дома',
        status: 'published',
        date: '20 января 2025',
        likes: 15,
        comments: 3,
        views: 289,
        qualifiesForBonus: false,
      },
      {
        id: 203,
        title: 'Сравнение утеплителей для СИП-панелей',
        status: 'moderation',
        date: '25 января 2025',
        likes: 0,
        comments: 0,
        views: 0,
        qualifiesForBonus: false,
      },
    ],
    listings: [
      {
        id: 501,
        title: 'Продам остатки СИП 125 мм 42 м²',
        category: 'sip-panels',
        city: 'Москва',
        price: 1450,
        status: 'published',
        views: 318,
        inquiries: 6,
        date: '12 января 2025',
        highlight: true,
      },
      {
        id: 502,
        title: 'Бригада для монтажа (2 недели в марте)',
        category: 'services',
        city: 'Калуга',
        price: 4800,
        status: 'moderation',
        views: 57,
        inquiries: 2,
        date: '21 января 2025',
      },
      {
        id: 503,
        title: 'Дом 82 м² (черновая) — забронирован',
        category: 'ready-homes',
        city: 'Тула',
        price: 2650000,
        status: 'draft',
        views: 0,
        inquiries: 0,
        date: 'Черновик',
      },
    ],
    badges: [
      { icon: '✍️', label: 'Первая статья', description: 'Опубликовали первую статью', earned: true },
      { icon: '❤️', label: 'Популярный', description: 'Статья набрала 20+ лайков', earned: true },
      { icon: '💬', label: 'Обсуждаемый', description: 'Статья набрала 10+ комментариев', earned: false },
      { icon: '📝', label: 'Плодовитый', description: 'Опубликовали 10 статей', earned: false },
      { icon: '⭐', label: 'Звезда', description: 'Попали в ТОП-10 рейтинга', earned: false },
      { icon: '🏆', label: 'Чемпион', description: 'Попали в ТОП-3 рейтинга', earned: false },
    ],
  };
}
