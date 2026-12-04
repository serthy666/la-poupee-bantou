import React, { useEffect, useRef, useState } from 'react';
import { Eye, Pause, Play, ShoppingBag, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getTranslations } from '../i18n/translations';
import type { VideoReel } from '../types';

interface ScrollVideoReelsProps {
  onInspectProduct: (productId: string) => void;
}

const AutoPlayReelCard: React.FC<{
  reel: VideoReel;
  onInspectProduct: (productId: string) => void;
}> = ({ reel, onInspectProduct }) => {
  const { language, products, getEffectivePrice, formatPrice, openOrderModal, resolveVideoUrl } = useStore();
  const t = getTranslations(language);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const resolvedSrc = resolveVideoUrl(reel.videoUrl);

  const linkedProduct = products.find((p) => p.id === reel.productId);
  const priceInfo = linkedProduct ? getEffectivePrice(linkedProduct) : null;

  // IntersectionObserver automatically starts the short video when scrolled into view and pauses when leaving!
  useEffect(() => {
    const el = cardRef.current;
    const vid = videoRef.current;
    if (!el || !vid) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.42) {
            if (!userPaused) {
              vid.play().then(() => setIsPlaying(true)).catch(() => {});
            }
          } else {
            vid.pause();
            setIsPlaying(false);
          }
        });
      },
      { threshold: [0.15, 0.42, 0.7] }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [userPaused]);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      setUserPaused(false);
      vid.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      setUserPaused(true);
      vid.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div
      ref={cardRef}
      className="group relative rounded-[28px] overflow-hidden glass-panel p-2 flex flex-col transition-all duration-500 hover:-translate-y-1.5 hover:border-[#d4af37]/60"
    >
      <div className="relative aspect-[3/4] rounded-[22px] overflow-hidden bg-[#0e0a07]">
        <video
          key={resolvedSrc}
          ref={videoRef}
          src={resolvedSrc}
          poster={reel.posterUrl}
          muted
          loop
          playsInline
          preload="metadata"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />

        {/* Top Row: Featured Badge + Auto-Playing Live Indicator */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-[#d4af37]/45 text-[10px] font-bold tracking-[0.14em] uppercase text-[#f5d276]">
            {reel.badge[language]}
          </span>
          <button
            onClick={togglePlay}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10px] font-bold text-white cursor-pointer hover:border-[#d4af37]"
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isPlaying ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
              }`}
            />
            <span>{isPlaying ? t.reels.playing : t.reels.paused}</span>
            {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
          </button>
        </div>
      </div>

      {/* Product Info Placed Cleanly Below Video (Never Blocking the Product!) */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <h3 className="font-display text-base sm:text-lg font-extrabold leading-tight mb-1 text-[var(--text-primary)]">
            {reel.title[language]}
          </h3>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-2">
            {reel.caption[language]}
          </p>
        </div>

        <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2.5">
          {priceInfo && (
            <div className="flex items-center justify-between gap-2">
              <span className="font-display text-sm font-extrabold text-[#d4af37] whitespace-nowrap">
                {formatPrice(priceInfo.final)}
              </span>
              {linkedProduct && (
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)] whitespace-nowrap">
                  {linkedProduct.volume}
                </span>
              )}
            </div>
          )}

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onInspectProduct(reel.productId)}
              className="px-2.5 py-2 rounded-full glass-pill text-[11px] font-semibold flex items-center justify-center gap-1.5 hover:border-[#d4af37] transition cursor-pointer whitespace-nowrap"
            >
              <Eye className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
              <span>{t.reels.inspect3d}</span>
            </button>
            <button
              type="button"
              onClick={() => openOrderModal(reel.productId)}
              className="btn-gold px-2.5 py-2 rounded-full text-[11px] flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
              <span>{t.reels.orderNow}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ScrollVideoReels: React.FC<ScrollVideoReelsProps> = ({ onInspectProduct }) => {
  const { reels, language } = useStore();
  const t = getTranslations(language);

  return (
    <section id="reels" className="relative py-20 sm:py-28 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-[11px] font-bold tracking-[0.2em] uppercase text-[#d4af37] mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.reels.eyebrow}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
              {t.reels.title}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md">
            {t.reels.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reels.map((reel) => (
            <AutoPlayReelCard
              key={reel.id}
              reel={reel}
              onInspectProduct={onInspectProduct}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
