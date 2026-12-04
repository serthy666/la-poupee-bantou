import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getTranslations } from '../i18n/translations';
import { soundEngine } from '../audio/soundEngine';

export const FaqSection: React.FC = () => {
  const { faq, language } = useStore();
  const t = getTranslations(language);
  const [openId, setOpenId] = useState<string | null>(faq[0]?.id || null);

  return (
    <section id="faq" className="relative py-20 sm:py-28 px-4 sm:px-8">
      <div className="bantu-border-strip absolute top-0 left-0 right-0 opacity-60" />

      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-[11px] font-bold tracking-[0.2em] uppercase text-[#d4af37] mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{t.faq.eyebrow}</span>
          </div>
          <h2 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight mb-3">
            {t.faq.title}
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-xl mx-auto">
            {t.faq.subtitle}
          </p>
        </div>

        <div className="space-y-3.5">
          {faq.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`glass-panel rounded-2xl overflow-hidden transition-all duration-300 ${
                  isOpen ? 'border-[#d4af37]/60' : 'hover:border-[#d4af37]/35'
                }`}
              >
                <button
                  onClick={() => {
                    setOpenId(isOpen ? null : item.id);
                    soundEngine.playChime(isOpen ? 0 : 2);
                  }}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-display text-base sm:text-lg font-bold leading-snug">
                    {item.question[language]}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#d4af37] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-6 pb-5 pt-1 text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)] border-t border-[var(--border-subtle)]">
                      {item.answer[language]}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
