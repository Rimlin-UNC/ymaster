import { useScrollReveal } from '../hooks/useScrollReveal';
import { reviews } from '../data/content';
import { Star, Quote } from 'lucide-react';

export function Reviews() {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section className="py-24 bg-[#fbfbfd]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-sm font-semibold text-[#FFA600] uppercase tracking-wider mb-3">Отзывы</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Что говорят <span className="gradient-text-blue">наши клиенты</span>
          </h2>
          <p className="text-lg text-[#86868b] max-w-2xl mx-auto">
            Более 150 семей уже живут в домах от Ямастер. 
            Вот что они говорят о нашей работе.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {reviews.map((review, i) => (
            <ReviewCard key={i} review={review} index={i} />
          ))}
        </div>

        {/* Social proof bar */}
        <div className="mt-12 rounded-2xl bg-white border border-gray-100 p-6 flex flex-wrap items-center justify-center gap-8">
          <div className="text-center">
            <div className="flex items-center gap-1 justify-center mb-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-xs text-[#86868b]">4.9 на Яндекс.Картах</p>
          </div>
          <div className="h-8 w-px bg-gray-200" />
          <div className="text-center">
            <p className="text-lg font-bold">150+</p>
            <p className="text-xs text-[#86868b]">Довольных клиентов</p>
          </div>
          <div className="h-8 w-px bg-gray-200" />
          <div className="text-center">
            <p className="text-lg font-bold">98%</p>
            <p className="text-xs text-[#86868b]">Рекомендуют нас</p>
          </div>
          <div className="h-8 w-px bg-gray-200" />
          <div className="text-center">
            <p className="text-lg font-bold">0</p>
            <p className="text-xs text-[#86868b]">Рекламаций</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ReviewCard({ review, index }: { review: typeof reviews[0]; index: number }) {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <div
      ref={ref}
      className={`group rounded-3xl bg-white border border-gray-100 p-6 lg:p-8 hover:shadow-xl transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FFA600] to-[#FFD060] flex items-center justify-center text-white font-bold">
            {review.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <p className="font-semibold">{review.name}</p>
            <p className="text-xs text-[#86868b]">{review.location}</p>
          </div>
        </div>
        <Quote className="w-8 h-8 text-[#FFA600]/10" />
      </div>

      <div className="flex gap-0.5 mb-3">
        {[...Array(review.rating)].map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
        ))}
      </div>

      <p className="text-[#1d1d1f] leading-relaxed mb-4">«{review.text}»</p>

      <div className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f5f7] px-3 py-1">
        <span className="text-xs text-[#86868b]">{review.project}</span>
      </div>
    </div>
  );
}
