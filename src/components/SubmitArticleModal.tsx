import { useState } from 'react';
import { X, Upload, Tag, CheckCircle2, PenTool, Info } from 'lucide-react';
import { blogCategories } from '../data/blogArticles';

interface SubmitArticleModalProps {
  onClose: () => void;
  userName: string;
}

export function SubmitArticleModal({ onClose, userName }: SubmitArticleModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl animate-scale-in">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors z-10"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="p-12 text-center">
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold mb-3">Статья отправлена!</h2>
            <p className="text-[#86868b] mb-2">
              Спасибо, {userName}! Ваша статья отправлена на модерацию.
            </p>
            <p className="text-[#86868b] text-sm mb-6">
              Мы проверим её в течение 24-48 часов и свяжемся с вами.
              После одобрения статья появится в блоге.
            </p>
            <button
              onClick={onClose}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0071e3] px-8 py-3 text-sm font-medium text-white hover:bg-[#0077ED] transition-colors"
            >
              Отлично!
            </button>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="bg-gradient-to-br from-[#0071e3] to-[#00c7ff] px-6 py-6 text-white">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
                  <PenTool className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold">Написать статью</h2>
                  <p className="text-sm text-white/80">Поделитесь опытом с сообществом</p>
                </div>
              </div>
            </div>

            {/* Info notice */}
            <div className="mx-6 mt-6 rounded-2xl bg-[#0071e3]/5 border border-[#0071e3]/10 p-4">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-[#0071e3] flex-shrink-0 mt-0.5" />
                <div className="text-sm text-[#1d1d1f]/70">
                  <p className="font-medium text-[#1d1d1f] mb-1">Правила публикации:</p>
                  <ul className="space-y-1 text-xs">
                    <li>• Статья должна быть оригинальной и соответствовать тематике строительства</li>
                    <li>• Запрещены ссылки на сторонние ресурсы и реклама</li>
                    <li>• Минимальный объём — 500 символов</li>
                    <li>• Модерация занимает 24-48 часов</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              {/* Title */}
              <div>
                <label className="text-sm font-medium text-[#1d1d1f] mb-1.5 block">
                  Заголовок статьи <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Например: Мой опыт строительства дома из СИП-панелей"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  maxLength={150}
                  className="w-full px-4 py-3 rounded-xl bg-[#f5f5f7] border border-transparent text-sm focus:outline-none focus:border-[#0071e3] focus:bg-white transition-all"
                />
                <span className="text-xs text-[#86868b] mt-1 block">{title.length}/150</span>
              </div>

              {/* Category */}
              <div>
                <label className="text-sm font-medium text-[#1d1d1f] mb-1.5 block">
                  Категория <span className="text-red-500">*</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {blogCategories.filter(c => c !== 'Все').map(cat => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                        category === cat
                          ? 'bg-[#0071e3] text-white'
                          : 'bg-[#f5f5f7] text-[#86868b] hover:text-[#1d1d1f]'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Content */}
              <div>
                <label className="text-sm font-medium text-[#1d1d1f] mb-1.5 block">
                  Текст статьи <span className="text-red-500">*</span>
                </label>
                <textarea
                  placeholder="Напишите вашу статью здесь... Расскажите о своём опыте строительства, поделитесь советами или интересной историей."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  required
                  minLength={500}
                  rows={10}
                  className="w-full px-4 py-3 rounded-xl bg-[#f5f5f7] border border-transparent text-sm resize-y focus:outline-none focus:border-[#0071e3] focus:bg-white transition-all leading-relaxed"
                />
                <span className={`text-xs mt-1 block ${content.length < 500 ? 'text-orange-500' : 'text-green-600'}`}>
                  {content.length}/500 мин. символов
                </span>
              </div>

              {/* Tags */}
              <div>
                <label className="text-sm font-medium text-[#1d1d1f] mb-1.5 block">
                  Теги (через запятую)
                </label>
                <div className="relative">
                  <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#86868b]" />
                  <input
                    type="text"
                    placeholder="строительство, сип панели, опыт"
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#f5f5f7] border border-transparent text-sm focus:outline-none focus:border-[#0071e3] focus:bg-white transition-all"
                  />
                </div>
              </div>

              {/* Image upload */}
              <div>
                <label className="text-sm font-medium text-[#1d1d1f] mb-1.5 block">
                  Обложка статьи
                </label>
                <div className="border-2 border-dashed border-gray-200 rounded-2xl p-6 text-center hover:border-[#0071e3]/30 transition-colors cursor-pointer">
                  <Upload className="w-8 h-8 text-[#86868b] mx-auto mb-2" />
                  <p className="text-sm text-[#86868b]">Перетащите изображение или нажмите для выбора</p>
                  <p className="text-xs text-[#86868b]/60 mt-1">JPEG, PNG, WebP до 5 МБ</p>
                </div>
              </div>

              {/* Author info */}
              <div className="rounded-2xl bg-[#f5f5f7] p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0071e3] to-[#00c7ff] flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                  {userName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <div>
                  <p className="text-sm font-medium">{userName}</p>
                  <p className="text-xs text-[#86868b]">Автор статьи</p>
                </div>
              </div>

              {/* Submit */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-3 rounded-xl bg-[#f5f5f7] text-sm font-medium text-[#86868b] hover:bg-gray-200 transition-colors"
                >
                  Отмена
                </button>
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#0071e3] text-sm font-medium text-white hover:bg-[#0077ED] transition-colors shadow-lg shadow-[#0071e3]/25"
                >
                  <PenTool className="w-4 h-4" />
                  Отправить на модерацию
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
