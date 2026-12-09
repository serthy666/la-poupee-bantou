import React from 'react';
import { Mail, MapPin, MessageCircle, Shield, ArrowUpRight, Download } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getTranslations } from '../i18n/translations';
import { getAllSocialLinks } from '../utils/socialLinks';

export const Footer: React.FC = () => {
  const { language, theme, settings, openAdmin, openOrderModal, openInstallModal, isAppInstalled } =
    useStore();
  const t = getTranslations(language);

  const logoSrc =
    theme === 'dark'
      ? './assets/logos/logo-gold-dark.webp'
      : './assets/logos/logo-gold-light.webp';

  const cleanWa = settings.social.whatsappNumber.replace(/[^\d]/g, '');

  const socials = getAllSocialLinks(settings.social);

  return (
    <>
      <footer className="relative pt-16 pb-10 px-4 sm:px-8 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 backdrop-blur-lg">
        <div className="bantu-border-strip absolute top-0 left-0 right-0" />

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[var(--border-subtle)]">
            {/* Brand Column */}
            <div className="md:col-span-4 space-y-4">
              <img src={logoSrc} alt={settings.brandName} className="h-14 w-auto" />
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-sm">
                {t.footer.tagline}
              </p>
              <div className="inline-flex items-center gap-2 text-xs text-[#d4af37] font-semibold">
                <MapPin className="w-4 h-4" />
                <span>
                  {settings.city}, {settings.country}
                </span>
              </div>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-2 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#d4af37]">
                {t.footer.quickLinks}
              </h4>
              <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                <li>
                  <a href="#boutique-3d" className="hover:text-[#d4af37] transition">
                    {t.nav.boutique3d}
                  </a>
                </li>

                <li>
                  <a href="#shelves" className="hover:text-[#d4af37] transition">
                    {t.nav.shelves}
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="hover:text-[#d4af37] transition">
                    {t.nav.reviews}
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[#d4af37] transition">
                    {t.nav.faq}
                  </a>
                </li>
              </ul>
            </div>

            {/* Direct Contact & Orders */}
            <div className="md:col-span-3 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#d4af37]">
                {t.footer.contact}
              </h4>
              <div className="space-y-2.5 text-sm">
                <a
                  href={`https://wa.me/${cleanWa}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-[var(--text-primary)] hover:text-[#25d366] transition font-semibold"
                >
                  <MessageCircle className="w-4 h-4 text-[#25d366]" />
                  <span>WhatsApp : {settings.social.whatsappNumber}</span>
                </a>
                <a
                  href={`mailto:${settings.social.email}`}
                  className="flex items-center gap-2.5 text-[var(--text-secondary)] hover:text-[#d4af37] transition break-all"
                >
                  <Mail className="w-4 h-4 text-[#d4af37] shrink-0" />
                  <span>{settings.social.email}</span>
                </a>
                <p className="text-xs text-[var(--text-muted)] pt-1">
                  {settings.deliveryNote[language]}
                </p>
              </div>
            </div>

            {/* Social Media Channels */}
            <div className="md:col-span-3 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#d4af37]">
                {t.footer.socials}
              </h4>
              <div className="flex flex-wrap gap-2">
                {socials.map((soc) => (
                  <a
                    key={soc.key}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-pill px-3.5 py-2 rounded-full text-xs font-semibold hover:border-[#d4af37] hover:text-[#d4af37] inline-flex items-center gap-1 transition"
                  >
                    <span>{soc.name}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 mt-3">
                <button
                  onClick={() => openOrderModal()}
                  className="btn-gold px-5 py-2.5 rounded-full text-xs cursor-pointer"
                >
                  {t.nav.order}
                </button>
                {!isAppInstalled && (
                  <button
                    onClick={openInstallModal}
                    className="glass-pill inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold hover:border-[#d4af37] hover:text-[#d4af37] transition cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>{t.hero.installBtn} (Android & iOS)</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
            <div>
              © {new Date().getFullYear()} {settings.brandName} Skin Care. {t.footer.rights}
            </div>
            <button
              onClick={openAdmin}
              className="inline-flex items-center gap-1.5 hover:text-[#d4af37] transition cursor-pointer font-semibold"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>{t.footer.adminAccess}</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Floating Frosted-Glass WhatsApp Concierge Button */}
      <a
        href={`https://wa.me/${cleanWa}?text=${encodeURIComponent(
          language === 'fr'
            ? 'Bonjour La Poupée Bantou ✨ Je souhaite découvrir et commander vos soins corporels.'
            : 'Hello La Poupée Bantou ✨ I would like to discover and order your body care rituals.'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={
          language === 'fr' ? 'Commander sur WhatsApp' : 'Order on WhatsApp'
        }
        className="fixed bottom-5 right-5 z-40 group flex items-center gap-2.5 pl-4 pr-3 py-2.5 rounded-full bg-[#158a43]/90 hover:bg-[#19a852] text-white backdrop-blur-xl border border-white/25 shadow-[0_14px_34px_-6px_rgba(21,138,67,0.75)] transition-all hover:scale-105"
      >
        <span className="hidden sm:inline text-xs font-bold tracking-wide">
          WhatsApp • {settings.social.whatsappNumber}
        </span>
        <span className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center">
          <MessageCircle className="w-5 h-5 fill-current" />
        </span>
      </a>
    </>
  );
};
