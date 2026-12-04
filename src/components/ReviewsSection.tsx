import React, { useMemo, useState } from 'react';
import { CheckCircle2, MessageSquareHeart, Send, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getTranslations } from '../i18n/translations';

export const ReviewsSection: React.FC = () => {
  const { reviews, addReview, products, language } = useStore();
  const t = getTranslations(language);

  const [author, setAuthor] = useState('');
  const [city, setCity] = useState('');
  const [productId, setProductId] = useState(products[0]?.id || '');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const avgRating = useMemo(() => {
    if (reviews.length === 0) return '5.0';
    const sum = reviews.reduce((a, r) => a + r.rating, 0);
    return (sum / reviews.length).toFixed(1);
  }, [reviews]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !comment.trim()) return;
    addReview({
      author: author.trim(),
      city: city.trim() || 'Cameroun',
      productId: productId || products[0]?.id || '',
      rating,
      comment: comment.trim(),
    });
    setAuthor('');
    setCity('');
    setComment('');
    setRating(5);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3200);
  };

  return (
    <section id="reviews" className="relative py-20 sm:py-28 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header + Average Rating Badge */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-[11px] font-bold tracking-[0.2em] uppercase text-[#d4af37] mb-4">
              <MessageSquareHeart className="w-3.5 h-3.5" />
              <span>{t.reviews.eyebrow}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight mb-3">
              {t.reviews.title}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-xl">
              {t.reviews.subtitle}
            </p>
          </div>

          <div className="glass-panel rounded-3xl px-6 py-4 flex items-center gap-4 self-start md:self-auto">
            <div className="font-display text-4xl font-extrabold text-gold-gradient">
              {avgRating}
            </div>
            <div>
              <div className="flex items-center gap-0.5 text-[#e5bc53] mb-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <div className="text-xs text-[var(--text-secondary)]">
                {reviews.length} {t.reviews.totalReviews}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Reviews Feed */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {reviews.map((rev) => {
              const prod = products.find((p) => p.id === rev.productId);
              return (
                <div
                  key={rev.id}
                  className="glass-panel rounded-3xl p-6 flex flex-col justify-between gap-4 hover:border-[#d4af37]/50 transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-0.5 text-[#e5bc53]">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < rev.rating ? 'fill-current' : 'opacity-25'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-[11px] font-mono text-[var(--text-muted)]">
                        {rev.date}
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed text-[var(--text-primary)] mb-4">
                      “{rev.comment}”
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                    <div>
                      <div className="font-bold text-sm flex items-center gap-1.5">
                        <span>{rev.author}</span>
                        {rev.verified && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        )}
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)]">{rev.city}</div>
                    </div>

                    {prod && (
                      <span className="px-2.5 py-1 rounded-full bg-[#d4af37]/12 border border-[#d4af37]/30 text-[10px] font-bold text-[#d4af37] truncate max-w-[130px]">
                        {prod.shortName[language]}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Leave a Comment / Review Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-5 glass-panel-strong rounded-3xl p-6 sm:p-7 space-y-4"
          >
            <h3 className="font-display text-xl font-extrabold mb-1">
              {t.reviews.writeTitle}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                  {t.reviews.nameLabel} *
                </label>
                <input
                  type="text"
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="ex: Vanessa N."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/15 dark:bg-black/35 border border-[var(--border-subtle)] focus:border-[#d4af37] outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                  {t.reviews.cityLabel}
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="ex: Douala"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/15 dark:bg-black/35 border border-[var(--border-subtle)] focus:border-[#d4af37] outline-none text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-center">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                  {t.reviews.productLabel}
                </label>
                <select
                  value={productId}
                  onChange={(e) => setProductId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] focus:border-[#d4af37] outline-none text-sm"
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name[language]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                  {t.reviews.ratingLabel}
                </label>
                <div className="flex items-center gap-1.5 py-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setRating(star)}
                      className="cursor-pointer transition-transform hover:scale-110"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          star <= rating
                            ? 'text-[#e5bc53] fill-current'
                            : 'text-[var(--text-muted)] opacity-35'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                {t.reviews.commentLabel} *
              </label>
              <textarea
                required
                rows={4}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={
                  language === 'fr'
                    ? 'Racontez les résultats sur votre peau...'
                    : 'Tell us about your skin results...'
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/15 dark:bg-black/35 border border-[var(--border-subtle)] focus:border-[#d4af37] outline-none text-sm resize-none"
              />
            </div>

            {submitted && (
              <div className="rounded-xl bg-emerald-500/15 border border-emerald-400/40 px-4 py-2.5 text-xs font-semibold text-emerald-300">
                ✦ {t.reviews.thanks}
              </div>
            )}

            <button
              type="submit"
              className="btn-gold w-full py-3 rounded-full text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>{t.reviews.submitBtn}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
