import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { blogPosts } from '../data/content';
import { Clock, ArrowRight, Tag, X } from 'lucide-react';

interface BlogProps {
  onOpenBlog?: () => void;
}

export function Blog({ onOpenBlog }: BlogProps) {
  const { ref, isVisible } = useScrollReveal(0.1);
  const [selectedPost, setSelectedPost] = useState<typeof blogPosts[0] | null>(null);

  return (
    <>
      <section className="py-24 bg-white" id="blog">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div ref={ref} className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="text-sm font-semibold text-[#FFA600] uppercase tracking-wider mb-3">Блог</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              Полезные <span className="gradient-text-blue">статьи</span>
            </h2>
            <p className="text-lg text-[#86868b] max-w-2xl mx-auto">
              Экспертные материалы о строительстве из СИП-панелей, 
              энергоэффективности и дизайне загородных домов.
            </p>
          </div>

          {/* Featured post */}
          <FeaturedPost post={blogPosts[0]} onClick={() => setSelectedPost(blogPosts[0])} />

          {/* Posts grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {blogPosts.slice(1).map((post, i) => (
              <BlogCard key={post.id} post={post} index={i} onClick={() => setSelectedPost(post)} />
            ))}
          </div>

          {/* View all button */}
          {onOpenBlog && (
            <div className="text-center mt-12">
              <button
                onClick={onOpenBlog}
                className="group inline-flex items-center gap-2 rounded-full bg-[#1d1d1f] px-8 py-4 text-base font-medium text-white hover:bg-[#FFA600] transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                Все статьи блога
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Post modal */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setSelectedPost(null)} />
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl">
            <div className="relative">
              <img
                src={selectedPost.image}
                alt={selectedPost.title}
                className="w-full h-[250px] object-cover rounded-t-3xl"
              />
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/90 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-4">
                <span className="inline-flex items-center gap-1 bg-[#FFA600] text-white text-xs font-medium rounded-full px-3 py-1">
                  <Tag className="w-3 h-3" />
                  {selectedPost.category}
                </span>
              </div>
            </div>
            <div className="p-6 lg:p-8">
              <div className="flex items-center gap-3 text-sm text-[#86868b] mb-4">
                <span>{selectedPost.date}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {selectedPost.readTime}
                </span>
              </div>
              <h2 className="text-2xl font-bold mb-4">{selectedPost.title}</h2>
              <p className="text-[#86868b] leading-relaxed mb-6">{selectedPost.excerpt}</p>
              <div className="prose prose-sm text-[#1d1d1f] leading-relaxed space-y-4">
                <p>
                  В строительной отрасли постоянно появляются новые технологии и материалы. 
                  Одна из самых перспективных — это строительство из структурных изолированных панелей (СИП).
                </p>
                <p>
                  СИП-панель представляет собой трёхслойную конструкцию: два листа ОСП (ориентированно-стружечной плиты) 
                  и пенополистирольный утеплитель между ними. Компания Ямастер производит панели размером 2500×1250 мм 
                  с толщиной утеплителя 100, 125 и 150 мм.
                </p>
                <p>
                  Преимущества этой технологии очевидны: высокая скорость строительства, 
                  отличная энергоэффективность, экологичность и доступная стоимость. 
                  Дом из СИП-панелей можно построить за 2-4 месяца — от фундамента до финишной отделки.
                </p>
                <p>
                  Если вас заинтересовало строительство из СИП-панелей, свяжитесь с нами для бесплатной консультации 
                  и расчёта стоимости вашего будущего дома.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-gray-100">
                <a
                  href="#calculator"
                  onClick={() => setSelectedPost(null)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FFA600] px-6 py-3 text-sm font-medium text-white hover:bg-[#E69500] transition-colors"
                >
                  Получить бесплатную консультацию
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function FeaturedPost({ post, onClick }: { post: typeof blogPosts[0]; onClick: () => void }) {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <div
      ref={ref}
      onClick={onClick}
      className={`group cursor-pointer rounded-3xl overflow-hidden bg-gradient-to-br from-[#1d1d1f] to-[#2d2d2f] transition-all duration-700 hover:shadow-2xl ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="grid lg:grid-cols-2">
        <div className="relative overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-[250px] lg:h-full object-cover group-hover:scale-105 transition-transform duration-700"
            loading="lazy"
          />
        </div>
        <div className="p-6 lg:p-10 flex flex-col justify-center text-white">
          <div className="flex items-center gap-3 mb-4">
            <span className="inline-flex items-center gap-1 bg-[#FFA600] text-white text-xs font-medium rounded-full px-3 py-1">
              <Tag className="w-3 h-3" />
              {post.category}
            </span>
            <span className="text-xs text-white/50 flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {post.readTime}
            </span>
          </div>
          <h3 className="text-2xl font-bold mb-3 group-hover:text-[#FFD060] transition-colors">
            {post.title}
          </h3>
          <p className="text-white/60 leading-relaxed mb-6">{post.excerpt}</p>
          <div className="flex items-center gap-2 text-[#FFA600] font-medium text-sm">
            Читать статью
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </div>
  );
}

function BlogCard({ post, index, onClick }: { post: typeof blogPosts[0]; index: number; onClick: () => void }) {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <div
      ref={ref}
      onClick={onClick}
      className={`group cursor-pointer rounded-3xl overflow-hidden bg-[#f5f5f7] hover:bg-white border border-transparent hover:border-gray-100 hover:shadow-xl transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <div className="relative overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-[180px] object-cover group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
        />
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center gap-1 bg-white/90 backdrop-blur text-[#1d1d1f] text-xs font-medium rounded-full px-3 py-1">
            {post.category}
          </span>
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-center gap-2 text-xs text-[#86868b] mb-2">
          <span>{post.date}</span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {post.readTime}
          </span>
        </div>
        <h3 className="font-bold mb-2 group-hover:text-[#FFA600] transition-colors line-clamp-2">
          {post.title}
        </h3>
        <p className="text-sm text-[#86868b] line-clamp-2">{post.excerpt}</p>
      </div>
    </div>
  );
}
