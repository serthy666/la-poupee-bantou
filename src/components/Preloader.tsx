import React, { useEffect, useState } from 'react';

const SEEN_KEY = 'lpb_preloader_seen_v1';

export const Preloader: React.FC = () => {
  const alreadySeen =
    typeof window !== 'undefined' && sessionStorage.getItem(SEEN_KEY) === '1';

  const [progress, setProgress] = useState(alreadySeen ? 100 : 0);
  const [hidden, setHidden] = useState(alreadySeen);
  const [gone, setGone] = useState(alreadySeen);

  useEffect(() => {
    if (alreadySeen) return;
    let val = 0;
    const timer = window.setInterval(() => {
      val += Math.random() * 24 + 16;
      if (val >= 100) {
        val = 100;
        setProgress(100);
        window.clearInterval(timer);
        sessionStorage.setItem(SEEN_KEY, '1');
        window.setTimeout(() => setHidden(true), 160);
        window.setTimeout(() => setGone(true), 620);
      } else {
        setProgress(Math.floor(val));
      }
    }, 52);

    return () => window.clearInterval(timer);
  }, [alreadySeen]);

  if (gone) return null;

  const isDark =
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark');
  const logoSrc = isDark
    ? './assets/logos/logo-gold-dark.webp'
    : './assets/logos/logo-gold-light.webp';

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--bg-primary)] transition-opacity duration-500 ${
        hidden ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative flex flex-col items-center">
        <div className="relative w-52 sm:w-64 mb-6">
          <img
            src={logoSrc}
            alt="La Poupée Bantou"
            fetchPriority="high"
            className="w-full h-auto opacity-20 grayscale"
          />
          <div
            className="absolute inset-0 overflow-hidden transition-all duration-100"
            style={{ clipPath: `inset(${100 - progress}% 0 0 0)` }}
          >
            <img
              src={logoSrc}
              alt=""
              className="w-full h-auto drop-shadow-[0_0_24px_rgba(212,175,55,0.45)]"
            />
          </div>
        </div>

        <div className="w-44 h-[2px] bg-[#d4af37]/20 rounded-full overflow-hidden mb-2.5">
          <div
            className="h-full bg-gradient-to-r from-[#9e731d] via-[#f5d882] to-[#d4af37] transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="font-mono text-xs tracking-[0.38em] text-[#a6781e]">
          {progress} %
        </div>
      </div>
    </div>
  );
};
