import React, { useEffect, useState } from 'react';
import { Check, Copy, Flame } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const PromoMarquee: React.FC = () => {
  const { promoBanner, language } = useStore();
  const [copied, setCopied] = useState(false);
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    if (!promoBanner.enabled || !promoBanner.countdownEnd) return;
    const tick = () => {
      const target = new Date(promoBanner.countdownEnd).getTime();
      const diff = target - Date.now();
      if (isNaN(diff) || diff <= 0) {
        setTimeLeft('');
        return;
      }
      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const m = Math.floor((diff / (1000 * 60)) % 60);
      const s = Math.floor((diff / 1000) % 60);
      setTimeLeft(
        `${d > 0 ? `${d}j ` : ''}${String(h).padStart(2, '0')}:${String(m).padStart(
          2,
          '0'
        )}:${String(s).padStart(2, '0')}`
      );
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [promoBanner.enabled, promoBanner.countdownEnd]);

  if (!promoBanner.enabled) return null;

  const themeStyles = {
    'gold-obsidian':
      'bg-gradient-to-r from-[#120b05] via-[#26180a] to-[#120b05] text-[#f9e29c] border-b border-[#d4af37]/35',
    'terracotta-fire':
      'bg-gradient-to-r from-[#2c0d07] via-[#8c2d13] to-[#2c0d07] text-[#fff2dc] border-b border-[#f5a76c]/45',
    'emerald-royal':
      'bg-gradient-to-r from-[#071f17] via-[#114231] to-[#071f17] text-[#e8f7ec] border-b border-[#d4af37]/35',
  };

  const handleCopyCode = () => {
    if (!promoBanner.promoCode) return;
    navigator.clipboard?.writeText(promoBanner.promoCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const text = promoBanner.text[language];

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-50 h-9 flex items-center overflow-hidden ${
        themeStyles[promoBanner.theme] || themeStyles['gold-obsidian']
      }`}
    >
      <div className="flex-1 overflow-hidden relative">
        <div
          className="animate-marquee flex items-center gap-12 whitespace-nowrap text-[11px] font-bold tracking-[0.14em] uppercase"
          style={
            {
              '--marquee-speed': `${promoBanner.speedSeconds || 26}s`,
            } as React.CSSProperties
          }
        >
          <span>{text}</span>
          <span>{text}</span>
          <span>{text}</span>
          <span>{text}</span>
        </div>
      </div>

      {/* Right sticky Promo Code & Countdown Pill */}
      <div className="hidden md:flex items-center gap-2 px-3 h-full bg-black/55 backdrop-blur-md border-l border-[#d4af37]/30 shrink-0">
        {timeLeft && (
          <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-[#f5d276]">
            <Flame className="w-3 h-3 text-[#f08b49]" />
            {timeLeft}
          </span>
        )}
        {promoBanner.promoCode && (
          <button
            onClick={handleCopyCode}
            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#d4af37] text-[#140c04] text-[10px] font-extrabold tracking-wider hover:brightness-110 transition cursor-pointer"
            title="Copier le code promo"
          >
            <span>{promoBanner.promoCode}</span>
            {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
          </button>
        )}
      </div>
    </div>
  );
};
