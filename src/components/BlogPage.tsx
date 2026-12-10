import { useState, useMemo } from 'react';
import { blogArticles, blogCategories, type BlogArticle, type CommentData } from '../data/blogArticles';
import {
  Search, Clock, Eye, Heart, MessageCircle, Share2, Bookmark,
  Tag, ArrowLeft, ArrowRight, ChevronDown, Filter, TrendingUp,
  Send, User, ThumbsUp, Sparkles, PenTool
} from 'lucide-react';
import { AuthModal } from './AuthModal';
import { SubmitArticleModal } from './SubmitArticleModal';
import { LeaderboardCompact } from './Leaderboard';

interface BlogPageProps {
  onBack: () => void;
  onOpenDashboard?: () => void;
  onAppLogin?: (name: string) => void;
  appUser?: { name: string; avatar: string } | null;
}

export function BlogPage({ onBack, onOpenDashboard, onAppLogin, appUser }: BlogPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('Все');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);
  const [sortBy, setSortBy] = useState<'date' | 'popular' | 'discussed'>('date');
  const [currentPage, setCurrentPage] = useState(1);
  const [likedArticles, setLikedArticles] = useState<Set<number>>(new Set());
  const [savedArticles, setSavedArticles] = useState<Set<number>>(new Set());
  const [likedComments, setLikedComments] = useState<Set<string>>(new Set());
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(!!appUser);
  const [userName, setUserName] = useState(appUser?.name || '');
  const [commentTexts, setCommentTexts] = useState<Record<number, string>>({});
  const [articleComments, setArticleComments] = useState<Record<number, CommentData[]>>({});
  const [showFilters, setShowFilters] = useState(false);

  const ARTICLES_PER_PAGE = 6;

  const filteredArticles = useMemo(() => {
    let result = [...blogArticles];

    if (selectedCategory !== 'Все') {
      result = result.filter(a => a.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(a =>
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    switch (sortBy) {
      case 'popular':
        result.sort((a, b) => b.likes - a.likes);
        break;
      case 'discussed':
        result.sort((a, b) => b.comments.length - a.comments.length);
        break;
      default:
        result.sort((a, b) => b.id - a.id);
    }

    return result;
  }, [selectedCategory, searchQuery, sortBy]);

  const totalPages = Math.ceil(filteredArticles.length / ARTICLES_PER_PAGE);
  const paginatedArticles = filteredArticles.slice(
    (currentPage - 1) * ARTICLES_PER_PAGE,
    currentPage * ARTICLES_PER_PAGE
  );

  const topArticles = useMemo(() =>
    [...blogArticles].sort((a, b) => b.views - a.views).slice(0, 5),
    []
  );

  const toggleLike = (articleId: number) => {
    setLikedArticles(prev => {
      const next = new Set(prev);
      if (next.has(articleId)) next.delete(articleId);
      else next.add(articleId);
      return next;
    });
  };

  const toggleSave = (articleId: number) => {
    setSavedArticles(prev => {
      const next = new Set(prev);
      if (next.has(articleId)) next.delete(articleId);
      else next.add(articleId);
      return next;
    });
  };

  const toggleCommentLike = (articleId: number, commentId: number) => {
    const key = `${articleId}-${commentId}`;
    setLikedComments(prev => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const addComment = (articleId: number) => {
    if (!isLoggedIn) {
      setShowAuthModal(true);
      return;
    }
    const text = commentTexts[articleId]?.trim();
    if (!text) return;

    const newComment: CommentData = {
      id: Date.now(),
      author: userName,
      avatar: userName.split(' ').map(n => n[0]).join('').slice(0, 2),
      text,
      date: 'Только что',
      likes: 0,
    };

    setArticleComments(prev => ({
      ...prev,
      [articleId]: [...(prev[articleId] || []), newComment],
    }));
    setCommentTexts(prev => ({ ...prev, [articleId]: '' }));
  };

  const getComments = (article: BlogArticle) => {
    return [...article.comments, ...(articleComments[article.id] || [])];
  };

  const handleLogin = (name: string) => {
    setUserName(name);
    setIsLoggedIn(true);
    setShowAuthModal(false);
    onAppLogin?.(name);
  };

  const shareArticle = (article: BlogArticle) => {
    if (navigator.share) {
      navigator.share({ title: article.title, text: article.excerpt, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Ссылка скопирована!');
    }
  };

  if (selectedArticle) {
    return (
      <ArticleView
        article={selectedArticle}
        onBack={() => setSelectedArticle(null)}
        onBackToHome={onBack}
        isLiked={likedArticles.has(selectedArticle.id)}
        isSaved={savedArticles.has(selectedArticle.id)}
        onToggleLike={() => toggleLike(selectedArticle.id)}
        onToggleSave={() => toggleSave(selectedArticle.id)}
        onShare={() => shareArticle(selectedArticle)}
        comments={getComments(selectedArticle)}
        commentText={commentTexts[selectedArticle.id] || ''}
        onCommentChange={(text) => setCommentTexts(prev => ({ ...prev, [selectedArticle.id]: text }))}
        onAddComment={() => addComment(selectedArticle.id)}
        likedComments={likedComments}
        onToggleCommentLike={(commentId) => toggleCommentLike(selectedArticle.id, commentId)}
        isLoggedIn={isLoggedIn}
        onShowAuth={() => setShowAuthModal(true)}
        relatedArticles={blogArticles.filter(a => a.category === selectedArticle.category && a.id !== selectedArticle.id).slice(0, 3)}
        onSelectArticle={setSelectedArticle}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#fbfbfd]">
      {/* Header */}
      <header className="glass border-b border-white/20 sticky top-0 z-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-14 items-center justify-between">
            <div className="flex items-center gap-3">
              <button onClick={onBack} className="p-2 rounded-lg hover:bg-black/5 transition-colors">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <a href="#" onClick={(e) => { e.preventDefault(); onBack(); }} className="flex items-center gap-2">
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
              <span className="hidden sm:inline text-[#86868b] text-sm">/ Блог</span>
            </div>

            <div className="flex items-center gap-3">
              {isLoggedIn ? (
                <button
                  onClick={() => onOpenDashboard?.()}
                  className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#0071e3] to-[#00c7ff] flex items-center justify-center text-white text-xs font-bold">
                    {userName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <span className="hidden sm:inline text-sm font-medium">{userName}</span>
                </button>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0071e3] hover:text-[#0077ED] transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span className="hidden sm:inline">Войти</span>
                </button>
              )}
              <button
                onClick={() => {
                  if (!isLoggedIn) { setShowAuthModal(true); return; }
                  setShowSubmitModal(true);
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0071e3] px-4 py-1.5 text-xs font-medium text-white hover:bg-[#0077ED] transition-colors"
              >
                <PenTool className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Написать статью</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative py-16 lg:py-24 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#0071e3]/5 rounded-full blur-3xl -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#00c7ff]/5 rounded-full blur-3xl translate-y-1/2" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#0071e3]/10 px-4 py-1.5 mb-6">
            <Sparkles className="w-4 h-4 text-[#0071e3]" />
            <span className="text-xs font-medium text-[#0071e3]">Экспертный контент о строительстве из СИП-панелей</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
            Блог <span className="gradient-text-blue">ЯМастер</span>
          </h1>
          <p className="text-lg text-[#86868b] max-w-2xl mx-auto mb-8">
            Полезные статьи, гайды и реальные истории о строительстве
            энергоэффективных домов из СИП-панелей
          </p>

          {/* Search */}
          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#86868b]" />
            <input
              type="text"
              placeholder="Поиск статей..."
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white border border-gray-200 text-sm focus:outline-none focus:border-[#0071e3] focus:ring-2 focus:ring-[#0071e3]/20 transition-all shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filters bar */}
          <div className="flex flex-col lg:flex-row gap-4 mb-8">
            {/* Categories */}
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3 lg:hidden">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#86868b]"
                >
                  <Filter className="w-4 h-4" />
                  Фильтры
                  <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
                </button>
              </div>
              <div className={`flex flex-wrap gap-2 ${showFilters ? 'block' : 'hidden lg:flex'}`}>
                {blogCategories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => { setSelectedCategory(cat); setCurrentPage(1); }}
                    className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                      selectedCategory === cat
                        ? 'bg-[#0071e3] text-white shadow-md shadow-[#0071e3]/25'
                        : 'bg-white text-[#86868b] hover:text-[#1d1d1f] border border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#86868b]">Сортировка:</span>
              {[
                { value: 'date' as const, label: 'Новые' },
                { value: 'popular' as const, label: 'Популярные' },
                { value: 'discussed' as const, label: 'Обсуждаемые' },
              ].map(s => (
                <button
                  key={s.value}
                  onClick={() => { setSortBy(s.value); setCurrentPage(1); }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    sortBy === s.value
                      ? 'bg-[#1d1d1f] text-white'
                      : 'text-[#86868b] hover:text-[#1d1d1f] hover:bg-gray-100'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Articles */}
            <div className="lg:col-span-2">
              {filteredArticles.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-3xl border border-gray-100">
                  <Search className="w-12 h-12 text-[#86868b]/30 mx-auto mb-4" />
                  <h3 className="text-lg font-bold mb-2">Статьи не найдены</h3>
                  <p className="text-[#86868b]">Попробуйте изменить фильтры или поисковый запрос</p>
                </div>
              ) : (
                <>
                  <div className="space-y-6">
                    {paginatedArticles.map((article) => (
                      <BlogArticleCard
                        key={article.id}
                        article={article}
                        onClick={() => { setSelectedArticle(article); window.scrollTo(0, 0); }}
                        isLiked={likedArticles.has(article.id)}
                        isSaved={savedArticles.has(article.id)}
                        onToggleLike={(e) => { e.stopPropagation(); toggleLike(article.id); }}
                        onToggleSave={(e) => { e.stopPropagation(); toggleSave(article.id); }}
                        onShare={(e) => { e.stopPropagation(); shareArticle(article); }}
                      />
                    ))}
                  </div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="flex items-center justify-center gap-2 mt-10">
                      <button
                        onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                        disabled={currentPage === 1}
                        className="p-2 rounded-xl bg-white border border-gray-200 disabled:opacity-30 hover:border-gray-300 transition-colors"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                        <button
                          key={page}
                          onClick={() => { setCurrentPage(page); window.scrollTo(0, 0); }}
                          className={`w-10 h-10 rounded-xl text-sm font-medium transition-all ${
                            currentPage === page
                              ? 'bg-[#0071e3] text-white shadow-md'
                              : 'bg-white border border-gray-200 text-[#86868b] hover:border-gray-300'
                          }`}
                        >
                          {page}
                        </button>
                      ))}
                      <button
                        onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                        disabled={currentPage === totalPages}
                        className="p-2 rounded-xl bg-white border border-gray-200 disabled:opacity-30 hover:border-gray-300 transition-colors"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Sidebar */}
            <aside className="space-y-6">
              {/* Leaderboard */}
              <LeaderboardCompact />

              {/* User Article CTA */}
              <div className="rounded-3xl bg-gradient-to-br from-[#0071e3] to-[#00c7ff] p-6 text-white">
                <PenTool className="w-8 h-8 mb-3 opacity-80" />
                <h3 className="text-lg font-bold mb-2">Поделитесь своей историей</h3>
                <p className="text-sm text-white/80 mb-4">
                  Расскажите о своём опыте строительства или поделитесь полезными советами.
                  Лучшие статьи будут опубликованы после модерации.
                </p>
                <button
                  onClick={() => {
                    if (!isLoggedIn) { setShowAuthModal(true); return; }
                    setShowSubmitModal(true);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-white text-[#0071e3] py-3 text-sm font-semibold hover:bg-white/90 transition-colors"
                >
                  <PenTool className="w-4 h-4" />
                  Написать статью
                </button>
              </div>

              {/* Popular articles */}
              <div className="rounded-3xl bg-white border border-gray-100 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-[#0071e3]" />
                  <h3 className="font-bold">Популярное</h3>
                </div>
                <div className="space-y-4">
                  {topArticles.map((article, i) => (
                    <button
                      key={article.id}
                      onClick={() => { setSelectedArticle(article); window.scrollTo(0, 0); }}
                      className="flex gap-3 w-full text-left group"
                    >
                      <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-[#f5f5f7] flex items-center justify-center text-xs font-bold text-[#86868b] group-hover:bg-[#0071e3] group-hover:text-white transition-colors">
                        {i + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-medium line-clamp-2 group-hover:text-[#0071e3] transition-colors">
                          {article.title}
                        </p>
                        <span className="text-xs text-[#86868b]">{article.views.toLocaleString()} просмотров</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Tags cloud */}
              <div className="rounded-3xl bg-white border border-gray-100 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Tag className="w-5 h-5 text-[#0071e3]" />
                  <h3 className="font-bold">Теги</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {Array.from(new Set(blogArticles.flatMap(a => a.tags))).map(tag => (
                    <button
                      key={tag}
                      onClick={() => { setSearchQuery(tag); setCurrentPage(1); window.scrollTo(0, 0); }}
                      className="px-3 py-1 rounded-full bg-[#f5f5f7] text-xs font-medium text-[#86868b] hover:bg-[#0071e3] hover:text-white transition-all"
                    >
                      #{tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Newsletter */}
              <div className="rounded-3xl bg-[#1d1d1f] p-6 text-white">
                <h3 className="font-bold mb-2">Подпишитесь на рассылку</h3>
                <p className="text-sm text-white/60 mb-4">
                  Новые статьи и специальные предложения — раз в неделю, без спама
                </p>
                <input
                  type="email"
                  placeholder="Ваш e-mail"
                  className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#0071e3] transition-colors mb-3"
                />
                <button className="w-full inline-flex items-center justify-center gap-2 bg-[#0071e3] text-white rounded-xl py-3 text-sm font-medium hover:bg-[#0077ED] transition-colors">
                  <Send className="w-4 h-4" />
                  Подписаться
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Footer mini */}
      <footer className="bg-[#1d1d1f] text-white py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <button onClick={onBack} className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Вернуться на главную
          </button>
          <p className="text-xs text-white/30 mt-4">© 2025 ООО «Ямастер». Все права защищены.</p>
        </div>
      </footer>

      {showAuthModal && <AuthModal onClose={() => setShowAuthModal(false)} onLogin={handleLogin} />}
      {showSubmitModal && <SubmitArticleModal onClose={() => setShowSubmitModal(false)} userName={userName} />}
    </div>
  );
}

/* ========= Article Card ========= */
function BlogArticleCard({
  article, onClick, isLiked, isSaved, onToggleLike, onToggleSave, onShare
}: {
  article: BlogArticle;
  onClick: () => void;
  isLiked: boolean;
  isSaved: boolean;
  onToggleLike: (e: React.MouseEvent) => void;
  onToggleSave: (e: React.MouseEvent) => void;
  onShare: (e: React.MouseEvent) => void;
}) {
  return (
    <article
      onClick={onClick}
      className="group cursor-pointer rounded-3xl bg-white border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
    >
      <div className="grid sm:grid-cols-5 gap-0">
        <div className="sm:col-span-2 relative overflow-hidden">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-[200px] sm:h-full object-cover group-hover:scale-105 transition-transform duration-700"
            loading="lazy"
          />
          <div className="absolute top-3 left-3">
            <span className="inline-flex items-center gap-1 bg-white/90 backdrop-blur text-[#1d1d1f] text-xs font-semibold rounded-full px-3 py-1">
              <Tag className="w-3 h-3 text-[#0071e3]" />
              {article.category}
            </span>
          </div>
        </div>

        <div className="sm:col-span-3 p-5 sm:p-6 flex flex-col">
          <div className="flex items-center gap-3 text-xs text-[#86868b] mb-3">
            <span>{article.date}</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {article.readTime}
            </span>
            <span className="flex items-center gap-1">
              <Eye className="w-3 h-3" />
              {article.views.toLocaleString()}
            </span>
          </div>

          <h2 className="text-lg font-bold mb-2 group-hover:text-[#0071e3] transition-colors line-clamp-2">
            {article.title}
          </h2>

          <p className="text-sm text-[#86868b] line-clamp-2 mb-4 flex-1">
            {article.excerpt}
          </p>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#0071e3]/20 to-[#00c7ff]/20 flex items-center justify-center text-xs font-bold text-[#0071e3]">
                {article.authorAvatar}
              </div>
              <span className="text-xs font-medium text-[#86868b]">{article.author}</span>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={onToggleLike}
                className={`p-2 rounded-xl transition-all ${isLiked ? 'text-red-500 bg-red-50' : 'text-[#86868b] hover:bg-gray-100'}`}
              >
                <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
              </button>
              <span className="text-xs text-[#86868b] mr-1">{article.likes + (isLiked ? 1 : 0)}</span>

              <button
                onClick={(e) => { e.stopPropagation(); }}
                className="p-2 rounded-xl text-[#86868b] hover:bg-gray-100 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
              </button>
              <span className="text-xs text-[#86868b] mr-1">{article.comments.length}</span>

              <button onClick={onToggleSave} className={`p-2 rounded-xl transition-all ${isSaved ? 'text-[#0071e3] bg-[#0071e3]/10' : 'text-[#86868b] hover:bg-gray-100'}`}>
                <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
              </button>

              <button onClick={onShare} className="p-2 rounded-xl text-[#86868b] hover:bg-gray-100 transition-all">
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ========= Article Full View ========= */
function ArticleView({
  article, onBack, onBackToHome, isLiked, isSaved,
  onToggleLike, onToggleSave, onShare,
  comments, commentText, onCommentChange, onAddComment,
  likedComments, onToggleCommentLike,
  isLoggedIn, onShowAuth,
  relatedArticles, onSelectArticle
}: {
  article: BlogArticle;
  onBack: () => void;
  onBackToHome: () => void;
  isLiked: boolean;
  isSaved: boolean;
  onToggleLike: () => void;
  onToggleSave: () => void;
  onShare: () => void;
  comments: CommentData[];
  commentText: string;
  onCommentChange: (text: string) => void;
  onAddComment: () => void;
  likedComments: Set<string>;
  onToggleCommentLike: (commentId: number) => void;
  isLoggedIn: boolean;
  onShowAuth: () => void;
  relatedArticles: BlogArticle[];
  onSelectArticle: (a: BlogArticle) => void;
}) {
  return (
    <div className="min-h-screen bg-[#fbfbfd]">
      {/* Header */}
      <header className="glass border-b border-white/20 sticky top-0 z-40">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-14 items-center justify-between">
            <div className="flex items-center gap-3">
              <button onClick={onBack} className="p-2 rounded-lg hover:bg-black/5 transition-colors">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <span className="text-sm text-[#86868b] hidden sm:inline">Назад к блогу</span>
            </div>

            <div className="flex items-center gap-1">
              <button onClick={onToggleLike} className={`p-2 rounded-xl transition-all ${isLiked ? 'text-red-500 bg-red-50' : 'text-[#86868b] hover:bg-gray-100'}`}>
                <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
              </button>
              <button onClick={onToggleSave} className={`p-2 rounded-xl transition-all ${isSaved ? 'text-[#0071e3] bg-[#0071e3]/10' : 'text-[#86868b] hover:bg-gray-100'}`}>
                <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
              </button>
              <button onClick={onShare} className="p-2 rounded-xl text-[#86868b] hover:bg-gray-100 transition-all">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Article */}
      <article className="pb-16">
        {/* Hero image */}
        <div className="relative h-[300px] sm:h-[400px] overflow-hidden">
          <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          <div className="absolute bottom-6 left-0 right-0 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-4xl">
              <span className="inline-flex items-center gap-1 bg-[#0071e3] text-white text-xs font-semibold rounded-full px-3 py-1 mb-3">
                <Tag className="w-3 h-3" />
                {article.category}
              </span>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
                {article.title}
              </h1>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 py-6 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0071e3] to-[#00c7ff] flex items-center justify-center text-white text-sm font-bold">
                {article.authorAvatar}
              </div>
              <div>
                <p className="text-sm font-semibold">{article.author}</p>
                <p className="text-xs text-[#86868b]">{article.date}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-xs text-[#86868b]">
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{article.readTime}</span>
              <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" />{article.views.toLocaleString()}</span>
              <span className="flex items-center gap-1"><Heart className="w-3.5 h-3.5" />{article.likes + (isLiked ? 1 : 0)}</span>
              <span className="flex items-center gap-1"><MessageCircle className="w-3.5 h-3.5" />{comments.length}</span>
            </div>
          </div>

          {/* Content */}
          <div className="py-8">
            <p className="text-lg text-[#1d1d1f] font-medium leading-relaxed mb-6">{article.excerpt}</p>
            <div className="prose prose-lg max-w-none text-[#1d1d1f]/80 leading-relaxed">
              {article.content.split('\n\n').map((paragraph, i) => (
                <p key={i} className="mb-4">{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 pb-8 border-b border-gray-100">
            {article.tags.map(tag => (
              <span key={tag} className="px-3 py-1 rounded-full bg-[#f5f5f7] text-xs font-medium text-[#86868b]">
                #{tag}
              </span>
            ))}
          </div>

          {/* Engagement bar */}
          <div className="flex items-center justify-between py-6 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <button
                onClick={onToggleLike}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
                  isLiked ? 'bg-red-50 text-red-500' : 'bg-[#f5f5f7] text-[#86868b] hover:text-red-500'
                }`}
              >
                <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                <span className="text-sm font-medium">{article.likes + (isLiked ? 1 : 0)}</span>
              </button>
              <button onClick={onShare} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#f5f5f7] text-[#86868b] hover:text-[#0071e3] transition-all">
                <Share2 className="w-5 h-5" />
                <span className="text-sm font-medium">Поделиться</span>
              </button>
              <button onClick={onToggleSave} className={`inline-flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
                isSaved ? 'bg-[#0071e3]/10 text-[#0071e3]' : 'bg-[#f5f5f7] text-[#86868b] hover:text-[#0071e3]'
              }`}>
                <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
                <span className="text-sm font-medium">Сохранить</span>
              </button>
            </div>
          </div>

          {/* Comments */}
          <div className="py-8">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-[#0071e3]" />
              Комментарии ({comments.length})
            </h3>

            {/* Add comment */}
            <div className="mb-8 rounded-2xl bg-white border border-gray-100 p-4">
              {isLoggedIn ? (
                <div>
                  <textarea
                    placeholder="Напишите комментарий..."
                    value={commentText}
                    onChange={(e) => onCommentChange(e.target.value)}
                    rows={3}
                    className="w-full bg-[#f5f5f7] rounded-xl px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#0071e3]/20"
                  />
                  <div className="flex justify-end mt-3">
                    <button
                      onClick={onAddComment}
                      disabled={!commentText.trim()}
                      className="inline-flex items-center gap-2 rounded-full bg-[#0071e3] px-5 py-2 text-sm font-medium text-white hover:bg-[#0077ED] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Send className="w-4 h-4" />
                      Отправить
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-4">
                  <p className="text-sm text-[#86868b] mb-3">Чтобы оставить комментарий, необходимо авторизоваться</p>
                  <button
                    onClick={onShowAuth}
                    className="inline-flex items-center gap-2 rounded-full bg-[#0071e3] px-5 py-2 text-sm font-medium text-white hover:bg-[#0077ED] transition-colors"
                  >
                    <User className="w-4 h-4" />
                    Войти
                  </button>
                </div>
              )}
            </div>

            {/* Comments list */}
            <div className="space-y-4">
              {comments.map(comment => {
                const commentKey = `${article.id}-${comment.id}`;
                const isCommentLiked = likedComments.has(commentKey);
                return (
                  <div key={comment.id} className="rounded-2xl bg-white border border-gray-100 p-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0071e3]/20 to-[#00c7ff]/20 flex items-center justify-center text-sm font-bold text-[#0071e3] flex-shrink-0">
                        {comment.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-semibold">{comment.author}</span>
                          <span className="text-xs text-[#86868b]">{comment.date}</span>
                        </div>
                        <p className="text-sm text-[#1d1d1f]/80 leading-relaxed">{comment.text}</p>
                        <button
                          onClick={() => onToggleCommentLike(comment.id)}
                          className={`mt-2 inline-flex items-center gap-1 text-xs transition-colors ${
                            isCommentLiked ? 'text-[#0071e3]' : 'text-[#86868b] hover:text-[#0071e3]'
                          }`}
                        >
                          <ThumbsUp className={`w-3.5 h-3.5 ${isCommentLiked ? 'fill-current' : ''}`} />
                          {comment.likes + (isCommentLiked ? 1 : 0)}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {comments.length === 0 && (
              <div className="text-center py-8 text-[#86868b]">
                <MessageCircle className="w-10 h-10 mx-auto mb-3 opacity-30" />
                <p className="text-sm">Пока нет комментариев. Будьте первым!</p>
              </div>
            )}
          </div>

          {/* Related */}
          {relatedArticles.length > 0 && (
            <div className="py-8 border-t border-gray-100">
              <h3 className="text-xl font-bold mb-6">Похожие статьи</h3>
              <div className="grid sm:grid-cols-3 gap-4">
                {relatedArticles.map(ra => (
                  <button
                    key={ra.id}
                    onClick={() => { onSelectArticle(ra); window.scrollTo(0, 0); }}
                    className="group text-left rounded-2xl overflow-hidden bg-white border border-gray-100 hover:shadow-lg transition-all"
                  >
                    <img src={ra.image} alt={ra.title} className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                    <div className="p-4">
                      <p className="text-sm font-bold line-clamp-2 group-hover:text-[#0071e3] transition-colors">{ra.title}</p>
                      <span className="text-xs text-[#86868b] mt-1 block">{ra.readTime}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <div className="mt-8 rounded-3xl bg-gradient-to-br from-[#0071e3] to-[#00c7ff] p-8 text-center text-white">
            <h3 className="text-2xl font-bold mb-3">Готовы начать строительство?</h3>
            <p className="text-white/80 mb-6">Получите бесплатную консультацию и расчёт стоимости вашего дома</p>
            <button onClick={onBackToHome} className="inline-flex items-center gap-2 rounded-full bg-white text-[#0071e3] px-8 py-3 font-semibold hover:bg-white/90 transition-colors">
              Рассчитать стоимость
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
