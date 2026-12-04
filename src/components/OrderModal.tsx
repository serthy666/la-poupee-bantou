import React, { useMemo, useState } from 'react';
import {
  Check,
  Mail,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getTranslations } from '../i18n/translations';

export const OrderModal: React.FC = () => {
  const {
    isOrderModalOpen,
    closeOrderModal,
    cart,
    products,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    getEffectivePrice,
    formatPrice,
    promoBanner,
    settings,
    language,
    logOrder,
  } = useStore();
  const t = getTranslations(language);

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [city, setCity] = useState('');
  const [note, setNote] = useState('');
  const [promoInput, setPromoInput] = useState('');
  const [appliedCode, setAppliedCode] = useState<string | null>(null);
  const [promoStatus, setPromoStatus] = useState<'idle' | 'ok' | 'err'>('idle');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const detailedItems = useMemo(() => {
    return cart
      .map((item) => {
        const product = products.find((p) => p.id === item.productId);
        if (!product) return null;
        const pricing = getEffectivePrice(product);
        return {
          product,
          quantity: item.quantity,
          unitPrice: pricing.final,
          originalUnitPrice: pricing.original,
          lineTotal: pricing.final * item.quantity,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [cart, products, getEffectivePrice]);

  const subtotal = useMemo(
    () => detailedItems.reduce((sum, i) => sum + i.lineTotal, 0),
    [detailedItems]
  );

  // Additional promo code bonus if user manually applies a valid code not already reflected as global promo
  const extraCodeDiscount = useMemo(() => {
    if (!appliedCode) return 0;
    const norm = appliedCode.trim().toUpperCase();
    if (norm === 'BLACK30') return Math.round(subtotal * 0.15);
    if (promoBanner.promoCode && norm === promoBanner.promoCode.toUpperCase()) {
      return promoBanner.globalDiscountPercent > 0 ? 0 : Math.round(subtotal * 0.1);
    }
    return 0;
  }, [appliedCode, subtotal, promoBanner]);

  const finalTotal = Math.max(0, subtotal - extraCodeDiscount);

  if (!isOrderModalOpen) return null;

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    const validCodes = [
      promoBanner.promoCode?.toUpperCase(),
      'BANTOU15',
      'BLACK30',
      'FREESHIP',
    ].filter(Boolean);
    if (code && validCodes.includes(code)) {
      setAppliedCode(code);
      setPromoStatus('ok');
    } else {
      setPromoStatus('err');
    }
  };

  const buildOrderSummaryText = () => {
    const lines = [
      `✨ COMMANDE — ${settings.brandName.toUpperCase()} ✨`,
      '',
      ...detailedItems.map(
        (i) =>
          `• ${i.quantity}x ${i.product.name[language]} (${i.product.volume}) — ${formatPrice(
            i.lineTotal
          )}`
      ),
      '',
      appliedCode ? `Code promo : ${appliedCode}` : null,
      `TOTAL ESTIMÉ : ${formatPrice(finalTotal)}`,
      '',
      '--- Coordonnées Client ---',
      `Nom : ${customerName || 'Non précisé'}`,
      `Téléphone : ${customerPhone || 'Non précisé'}`,
      customerEmail ? `E-mail : ${customerEmail}` : null,
      `Ville / Livraison : ${city || 'Non précisé'}`,
      note ? `Note : ${note}` : null,
    ].filter((l) => l !== null);
    return lines.join('\n');
  };

  const recordCurrentOrder = (
    channel: 'whatsapp' | 'email' | 'instagram' | 'tiktok' | 'youtube' | 'linkedin'
  ) => {
    logOrder({
      customerName: customerName || 'Client Boutique',
      customerPhone: customerPhone || '-',
      customerEmail: customerEmail || '-',
      city: city || settings.city,
      channel,
      items: detailedItems.map((i) => ({
        productId: i.product.id,
        name: i.product.name[language],
        quantity: i.quantity,
        unitPrice: i.unitPrice,
      })),
      promoCodeApplied: appliedCode || undefined,
      totalXaf: finalTotal,
      note: note || undefined,
    });
  };

  // 1. Order via WhatsApp (+237 686059382)
  const handleWhatsAppOrder = () => {
    if (detailedItems.length === 0) return;
    recordCurrentOrder('whatsapp');
    const cleanNumber = settings.social.whatsappNumber.replace(/[^\d]/g, '');
    const msg = encodeURIComponent(buildOrderSummaryText());
    window.open(`https://wa.me/${cleanNumber}?text=${msg}`, '_blank', 'noopener,noreferrer');
  };

  // 2. Order via Email (configured in Admin settings)
  const handleEmailOrder = () => {
    if (detailedItems.length === 0) return;
    recordCurrentOrder('email');
    const subject = encodeURIComponent(
      `Nouvelle commande ${settings.brandName} — ${customerName || 'Client'}`
    );
    const body = encodeURIComponent(buildOrderSummaryText());
    window.location.href = `mailto:${settings.social.email}?subject=${subject}&body=${body}`;
    setToastMsg(t.orderModal.emailSuccess);
    setTimeout(() => setToastMsg(null), 3500);
  };

  // 3. Order via Social Media (copies formatted summary + opens channel)
  const handleSocialOrder = (
    channel: 'tiktok' | 'instagram' | 'youtube' | 'linkedin',
    url: string
  ) => {
    if (detailedItems.length > 0) {
      recordCurrentOrder(channel);
      navigator.clipboard?.writeText(buildOrderSummaryText());
      setToastMsg(t.orderModal.copiedNotice);
      setTimeout(() => setToastMsg(null), 3500);
    }
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md">
      <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto glass-panel-strong rounded-3xl p-5 sm:p-8 border border-[#d4af37]/35">
        {/* Top Close */}
        <div className="flex items-start justify-between gap-4 pb-4 mb-6 border-b border-[var(--border-subtle)]">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#d4af37] mb-1">
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>LA POUPÉE BANTOU • CHECKOUT</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              {t.orderModal.title}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-0.5">
              {t.orderModal.subtitle}
            </p>
          </div>
          <button
            onClick={closeOrderModal}
            aria-label="Close checkout"
            className="w-10 h-10 rounded-full glass-pill flex items-center justify-center hover:border-[#d4af37] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
          {/* LEFT: Cart Items + Quick Add + Promo Code */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#d4af37]">
                {t.orderModal.yourCart} ({detailedItems.length})
              </h3>
              {detailedItems.length > 0 && (
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-[11px] text-[var(--text-muted)] hover:text-red-400 cursor-pointer"
                >
                  {language === 'fr' ? 'Vider' : 'Clear'}
                </button>
              )}
            </div>

            {detailedItems.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[var(--border-glass)] p-5 text-center space-y-3">
                <p className="text-sm text-[var(--text-secondary)]">
                  {t.orderModal.cartEmpty}
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {products.slice(0, 4).map((p) => (
                    <button
                      key={p.id}
                      onClick={() => addToCart(p.id, 1)}
                      className="px-3 py-1.5 rounded-full glass-pill text-xs font-semibold hover:border-[#d4af37] cursor-pointer"
                    >
                      + {p.shortName[language]}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                {detailedItems.map(({ product, quantity, lineTotal }) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-3 p-2.5 rounded-2xl bg-black/15 dark:bg-black/35 border border-[var(--border-subtle)]"
                  >
                    <img
                      src={product.image}
                      alt={product.name[language]}
                      className="w-14 h-14 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-sm truncate">
                        {product.name[language]}
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)]">
                        {product.volume} • {formatPrice(lineTotal)}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => updateCartQty(product.id, quantity - 1)}
                        className="w-7 h-7 rounded-full glass-pill flex items-center justify-center cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-5 text-center text-xs font-bold">{quantity}</span>
                      <button
                        onClick={() => updateCartQty(product.id, quantity + 1)}
                        className="w-7 h-7 rounded-full glass-pill flex items-center justify-center cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => removeFromCart(product.id)}
                        className="w-7 h-7 rounded-full flex items-center justify-center text-[var(--text-muted)] hover:text-red-400 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Quick Add Remaining Products */}
            {detailedItems.length > 0 && (
              <div className="pt-1">
                <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--text-muted)] mb-2">
                  + {language === 'fr' ? 'Compléter votre routine' : 'Complete your routine'}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {products
                    .filter((p) => !cart.some((c) => c.productId === p.id))
                    .slice(0, 4)
                    .map((p) => (
                      <button
                        key={p.id}
                        onClick={() => addToCart(p.id, 1)}
                        className="px-2.5 py-1 rounded-full border border-[var(--border-subtle)] hover:border-[#d4af37] text-[11px] font-medium transition cursor-pointer"
                      >
                        + {p.shortName[language]}
                      </button>
                    ))}
                </div>
              </div>
            )}

            {/* Promo Code Input */}
            <div className="flex items-center gap-2 pt-2">
              <div className="relative flex-1">
                <Tag className="w-3.5 h-3.5 text-[#d4af37] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder={t.orderModal.promoCodePlaceholder}
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-black/15 dark:bg-black/35 border border-[var(--border-subtle)] focus:border-[#d4af37] outline-none text-xs uppercase"
                />
              </div>
              <button
                type="button"
                onClick={handleApplyPromo}
                className="px-4 py-2 rounded-xl glass-pill text-xs font-bold hover:border-[#d4af37] cursor-pointer"
              >
                {t.orderModal.applyPromo}
              </button>
            </div>
            {promoStatus === 'ok' && (
              <div className="text-xs text-emerald-400 flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5" />
                {t.orderModal.promoApplied} ({appliedCode})
              </div>
            )}
            {promoStatus === 'err' && (
              <div className="text-xs text-amber-400">{t.orderModal.promoInvalid}</div>
            )}

            {/* Summary Totals */}
            <div className="rounded-2xl bg-black/15 dark:bg-black/35 border border-[var(--border-subtle)] p-4 space-y-1.5 text-sm">
              <div className="flex justify-between text-[var(--text-secondary)]">
                <span>{t.orderModal.subtotal}</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              {extraCodeDiscount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>{t.orderModal.discount} ({appliedCode})</span>
                  <span>-{formatPrice(extraCodeDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between font-display text-lg font-extrabold pt-2 border-t border-[var(--border-subtle)]">
                <span>{t.orderModal.total}</span>
                <span className="text-[#d4af37]">{formatPrice(finalTotal)}</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Customer Details + Multichannel Order Actions */}
          <div className="lg:col-span-6 space-y-3.5">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#d4af37]">
              {t.orderModal.customerInfo}
            </h3>

            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder={t.orderModal.namePlaceholder}
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/15 dark:bg-black/35 border border-[var(--border-subtle)] focus:border-[#d4af37] outline-none text-sm"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="tel"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder={t.orderModal.phonePlaceholder}
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/15 dark:bg-black/35 border border-[var(--border-subtle)] focus:border-[#d4af37] outline-none text-sm"
              />
              <input
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder={t.orderModal.emailPlaceholder}
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/15 dark:bg-black/35 border border-[var(--border-subtle)] focus:border-[#d4af37] outline-none text-sm"
              />
            </div>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder={t.orderModal.cityPlaceholder}
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/15 dark:bg-black/35 border border-[var(--border-subtle)] focus:border-[#d4af37] outline-none text-sm"
            />
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t.orderModal.notePlaceholder}
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/15 dark:bg-black/35 border border-[var(--border-subtle)] focus:border-[#d4af37] outline-none text-sm resize-none"
            />

            {toastMsg && (
              <div className="rounded-xl bg-[#d4af37]/20 border border-[#d4af37]/50 px-3.5 py-2 text-xs font-semibold text-[#f5d276]">
                ✦ {toastMsg}
              </div>
            )}

            {/* Primary CTA 1: WhatsApp +237 686059382 */}
            <button
              onClick={handleWhatsAppOrder}
              disabled={detailedItems.length === 0}
              className="w-full py-3.5 px-5 rounded-full bg-gradient-to-r from-[#1fa855] to-[#128c41] hover:brightness-110 disabled:opacity-45 text-white font-bold text-sm flex items-center justify-center gap-2.5 shadow-lg transition cursor-pointer"
            >
              <MessageCircle className="w-4.5 h-4.5" />
              <span>
                {t.orderModal.orderViaWhatsapp} ({settings.social.whatsappNumber})
              </span>
            </button>

            {/* Primary CTA 2: Email Order */}
            <button
              onClick={handleEmailOrder}
              disabled={detailedItems.length === 0}
              className="btn-gold w-full py-3 px-5 rounded-full disabled:opacity-45 text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>
                {t.orderModal.orderViaEmail} ({settings.social.email})
              </span>
            </button>

            {/* Social Media Direct Order Buttons */}
            <div className="pt-2">
              <div className="text-[11px] font-semibold text-[var(--text-muted)] mb-2.5">
                {t.orderModal.orderViaSocial}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  onClick={() => handleSocialOrder('tiktok', settings.social.tiktok)}
                  className="glass-pill py-2 px-3 rounded-xl text-xs font-bold hover:border-[#d4af37] transition cursor-pointer"
                >
                  TikTok
                </button>
                <button
                  onClick={() => handleSocialOrder('instagram', settings.social.instagram)}
                  className="glass-pill py-2 px-3 rounded-xl text-xs font-bold hover:border-[#d4af37] transition cursor-pointer"
                >
                  Instagram
                </button>
                <button
                  onClick={() => handleSocialOrder('youtube', settings.social.youtube)}
                  className="glass-pill py-2 px-3 rounded-xl text-xs font-bold hover:border-[#d4af37] transition cursor-pointer"
                >
                  YouTube
                </button>
                <button
                  onClick={() => handleSocialOrder('linkedin', settings.social.linkedin)}
                  className="glass-pill py-2 px-3 rounded-xl text-xs font-bold hover:border-[#d4af37] transition cursor-pointer"
                >
                  LinkedIn
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
