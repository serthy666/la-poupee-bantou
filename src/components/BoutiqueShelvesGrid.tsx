import React, { useEffect, useMemo, useState } from 'react';
import { Eye, Plus, ShoppingBag, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getTranslations } from '../i18n/translations';
import type { Product, ProductCategoryId } from '../types';
import { ShareButton } from './ShareButton';
import { ResilientImage } from './ResilientImage';

interface BoutiqueShelvesGridProps {
  onInspectProduct: (productId: string) => void;
}

export const BoutiqueShelvesGrid: React.FC<BoutiqueShelvesGridProps> = ({
  onInspectProduct,
}) => {
  const {
    products,
    language,
    getEffectivePrice,
    formatPrice,
    openOrderModal,
    addToCart,
    resolveMediaUrl,
  } = useStore();
  const t = getTranslations(language);
  const [filter, setFilter] = useState<'all' | ProductCategoryId>('all');
  const [unlockedHovers, setUnlockedHovers] = useState<Record<string, boolean>>({});

  const unlockHover = (id: string) => {
    setUnlockedHovers((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  // Gently stagger background hover media hydration so visible thumbnails never contend on slow connections
  useEffect(() => {
    const timers: number[] = [];
    products.forEach((p, idx) => {
      if (!p.hoverMedia) return;
      const tId = window.setTimeout(() => {
        setUnlockedHovers((prev) => (prev[p.id] ? prev : { ...prev, [p.id]: true }));
      }, 2400 + idx * 650);
      timers.push(tId);
    });
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [products]);

  const categories: Array<{ id: 'all' | ProductCategoryId; label: string }> = [
    { id: 'all', label: t.boutiqueSection.all },
    { id: 'nettoyage', label: t.boutiqueSection.nettoyage },
    { id: 'exfoliation', label: t.boutiqueSection.exfoliation },
    { id: 'hydratation', label: t.boutiqueSection.hydratation },
    { id: 'soins-cibles', label: t.boutiqueSection['soins-cibles'] },
  ];

  const filteredProducts = useMemo(() => {
    if (filter === 'all') return products;
    return products.filter((p) => p.category === filter);
  }, [products, filter]);

  // Split products into realistic boutique wooden Afro shelves (rows of up to 4 items!)
  const shelfRows = useMemo(() => {
    const rows: Product[][] = [];
    for (let i = 0; i < filteredProducts.length; i += 4) {
      rows.push(filteredProducts.slice(i, i + 4));
    }
    return rows;
  }, [filteredProducts]);

  return (
    <section id="shelves" className="relative py-20 sm:py-28 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header + Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-[11px] font-bold tracking-[0.2em] uppercase text-[#d4af37] mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.boutiqueSection.eyebrow}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight mb-3">
              {t.boutiqueSection.title}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-xl">
              {t.boutiqueSection.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  filter === cat.id
                    ? 'btn-gold'
                    : 'glass-pill text-[var(--text-secondary)] hover:border-[#d4af37]/60'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Carved Wooden Afro Boutique Shelves Rows */}
        <div className="space-y-14">
          {shelfRows.map((row, rowIdx) => (
            <div key={rowIdx} className="relative">
              {/* Products resting cleanly on this Afro carved wooden shelf */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10 pb-6 px-2 sm:px-4">
                {row.map((product) => {
                  const price = getEffectivePrice(product);
                  return (
                    <article
                      key={product.id}
                      onMouseEnter={() => unlockHover(product.id)}
                      onFocus={() => unlockHover(product.id)}
                      onTouchStart={() => unlockHover(product.id)}
                      className="group glass-panel rounded-3xl overflow-hidden flex flex-col transition-all duration-400 hover:-translate-y-2 hover:border-[#d4af37]/70"
                    >
                      {/* Studio Photo Frame — Hover reveals real lifestyle photo / body-application WebP (L'Oréal Paris style!) */}
                      <div className="relative aspect-[4/4.3] overflow-hidden bg-[#f5eee1]">
                        <ResilientImage
                          src={resolveMediaUrl(product.image)}
                          alt={product.name[language]}
                          width={720}
                          height={774}
                          loading="lazy"
                          decoding="async"
                          className={`w-full h-full object-cover transition-all duration-500 ${
                            product.hoverMedia
                              ? 'group-hover:opacity-0 group-hover:scale-105'
                              : 'group-hover:scale-105'
                          }`}
                        />
                        {product.hoverMedia && unlockedHovers[product.id] && (
                          <ResilientImage
                            src={resolveMediaUrl(product.hoverMedia)}
                            alt={`${product.name[language]} — application`}
                            width={640}
                            height={688}
                            loading="eager"
                            decoding="async"
                            className="absolute inset-0 w-full h-full object-cover opacity-0 scale-105 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500"
                          />
                        )}

                        {/* Top Volume & Promo Badges */}
                        <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between gap-2">
                          <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10px] font-bold uppercase tracking-wider text-white">
                            {product.volume}
                          </span>
                          {price.discountPercent > 0 && (
                            <span className="px-2.5 py-1 rounded-full bg-[#c86d44] text-white text-[10px] font-extrabold tracking-wider shadow-lg">
                              -{price.discountPercent}%
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Product Content */}
                      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                        <div>
                          <h3 className="font-display text-base sm:text-lg font-extrabold leading-snug mb-1">
                            {product.name[language]}
                          </h3>
                          <p className="text-xs text-[var(--text-secondary)] line-clamp-2 mb-3">
                            {product.tagline[language]}
                          </p>
                          <div className="flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => onInspectProduct(product.id)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-pill text-[11px] font-semibold text-[var(--text-primary)] hover:border-[#d4af37] hover:text-[#d4af37] transition cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5 text-[#d4af37]" />
                              <span>{t.boutiqueSection.view3d}</span>
                            </button>
                            <ShareButton
                              compact
                              title={`${product.name[language]} — La Poupée Bantou`}
                              text={`${product.name[language]} (${product.volume}) — ${product.tagline[language]}`}
                            />
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--border-subtle)]">
                          <div className="shrink-0">
                            {price.discountPercent > 0 && (
                              <div className="text-[11px] line-through text-[var(--text-muted)] whitespace-nowrap">
                                {formatPrice(price.original)}
                              </div>
                            )}
                            <div className="font-display text-sm sm:text-[15px] font-extrabold text-[#d4af37] whitespace-nowrap">
                              {formatPrice(price.final)}
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => addToCart(product.id, 1)}
                              aria-label={t.hero.addToCart}
                              title={t.hero.addToCart}
                              className="w-8 h-8 rounded-full glass-pill flex items-center justify-center hover:border-[#d4af37] hover:text-[#d4af37] transition cursor-pointer shrink-0"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => openOrderModal(product.id)}
                              className="btn-gold px-3 py-2 rounded-full text-[11px] flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                            >
                              <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                              <span>{t.boutiqueSection.buy}</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Architectural Carved Wooden Afro Boutique Shelf Ledge (Direct Tribute to Image 13!) */}
              <div className="relative -mt-3 h-7 rounded-xl overflow-hidden shadow-[0_18px_36px_-10px_rgba(0,0,0,0.65)] border-t border-[#f3d783]/45 bg-gradient-to-b from-[#7a4b29] via-[#543118] to-[#2e190b]">
                <div className="bantu-border-strip h-full opacity-90" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
