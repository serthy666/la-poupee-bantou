import React from 'react';
import { Award, Leaf, ShieldCheck, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getTranslations } from '../i18n/translations';
import { ResilientImage } from './ResilientImage';

export const ManifestoSection: React.FC = () => {
  const { language } = useStore();
  const t = getTranslations(language);
  const icons = [Leaf, ShieldCheck, Award, Truck];

  return (
    <section className="relative py-24 sm:py-32 px-4 sm:px-8 overflow-hidden">
      {/* Subtle Afro-Geometric Top Border */}
      <div className="bantu-border-strip absolute top-0 left-0 right-0 opacity-75" />

      {/* Giant Kinetic Watermark Typography (CIAO Energy Style!) */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center select-none overflow-hidden opacity-[0.045]">
        <div className="font-display text-[13vw] font-extrabold leading-none tracking-tight text-[#d4af37]">
          {t.manifesto.bgTop}
        </div>
        <div className="font-display text-[13vw] font-extrabold leading-none tracking-tight text-[#c86d44]">
          {t.manifesto.bgBottom}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-[11px] font-bold tracking-[0.2em] uppercase text-[#d4af37] mb-5">
              <span>✦</span>
              <span>{t.manifesto.badge}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold leading-[1.08] tracking-tight mb-5">
              {t.manifesto.title}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[var(--text-secondary)] max-w-2xl">
              {t.manifesto.subtitle}
            </p>
          </div>

          {/* Luxury Night Boutique Facade Frame */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden glass-panel p-2.5 group">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
                <ResilientImage
                  src="./assets/images/boutique-facade.webp"
                  alt="Collection Officielle La Poupée Bantou — 8 Soins Corporels"
                  width={960}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#f5d276]">
                      MAISON LA POUPÉE BANTOU
                    </div>
                    <div className="font-serif-luxury italic text-lg">
                      Douala • Yaoundé • Diaspora
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#d4af37]/25 border border-[#d4af37]/60 text-[10px] font-bold uppercase tracking-wider text-[#f5d276] backdrop-blur-md">
                    OPEN 7/7
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Brand Pillars in Frosted Glass */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {t.manifesto.pillars.map((pillar, idx) => {
            const Icon = icons[idx] || Leaf;
            return (
              <div
                key={pillar.title}
                className="glass-panel rounded-3xl p-6 hover:border-[#d4af37]/60 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#f5d882]/25 to-[#c86d44]/20 border border-[#d4af37]/40 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-[#d4af37]" />
                </div>
                <h3 className="font-display text-lg font-bold mb-2">{pillar.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
