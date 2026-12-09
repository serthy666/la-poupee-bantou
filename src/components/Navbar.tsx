import React, { useState } from 'react';
import {
  Download,
  Menu,
  Moon,
  Shield,
  ShoppingBag,
  Smartphone,
  Sun,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getTranslations } from '../i18n/translations';
import { ShareButton } from './ShareButton';

export const Navbar: React.FC = () => {
  const {
    language,
    setLanguage,
    theme,
    toggleTheme,
    soundOn,
    toggleSound,
    cartCount,
    openOrderModal,
    openAdmin,
    openInstallModal,
    promoBanner,
  } = useStore();
  const t = getTranslations(language);
  const [menuOpen, setMenuOpen] = useState(false);

  const logoSrc =
    theme === 'dark'
      ? './assets/logos/logo-gold-dark.webp'
      : './assets/logos/logo-gold-light.webp';

  const navItems = [
    { href: '#boutique-3d', label: t.nav.boutique3d },
    { href: '#film', label: language === 'fr' ? 'Film Officiel' : 'Launch Film' },
    { href: '#shelves', label: t.nav.shelves },
    { href: '#reviews', label: t.nav.reviews },
    { href: '#faq', label: t.nav.faq },
  ];

  return (
    <>
      <header
        className={`fixed left-0 right-0 z-40 px-3 sm:px-6 transition-all duration-300 ${
          promoBanner.enabled ? 'top-11' : 'top-3'
        }`}
      >
        <div className="max-w-7xl mx-auto glass-panel rounded-full px-3 sm:px-5 h-15 flex items-center justify-between gap-2">
          {/* LEFT: CIAO-Style Animated Audio Toggle + Theme Toggle */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleSound}
              aria-label="Toggle soundscape"
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-bold tracking-[0.14em] uppercase transition-all cursor-pointer border ${
                soundOn
                  ? 'border-[#d4af37]/60 bg-[#d4af37]/15 text-[#d4af37]'
                  : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[#d4af37]/50'
              }`}
            >
              <span className="hidden sm:inline">{soundOn ? t.nav.soundOn : t.nav.soundOff}</span>
              <span className="flex items-end gap-[2px] h-3.5 w-4 justify-center">
                {[0, 1, 2, 3].map((bar) => (
                  <span
                    key={bar}
                    className={`w-[2.5px] rounded-full transition-all ${
                      soundOn
                        ? 'bg-[#d4af37] eq-bar h-full'
                        : 'bg-current opacity-50 h-1.5'
                    }`}
                    style={{
                      animationDelay: `${bar * 0.16}s`,
                    }}
                  />
                ))}
              </span>
            </button>

            <button
              onClick={toggleTheme}
              aria-label="Toggle dark/light mode"
              className="w-9 h-9 rounded-full flex items-center justify-center border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[#d4af37] transition-all cursor-pointer"
              title={theme === 'dark' ? 'Mode Clair' : 'Mode Sombre'}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-[#f5d276]" />
              ) : (
                <Moon className="w-4 h-4 text-[#8f6415]" />
              )}
            </button>

            <ShareButton
              compact
              direction="down"
              align="left"
              className="w-9 h-9 rounded-full flex items-center justify-center border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[#d4af37] hover:text-[#d4af37] transition-all cursor-pointer shrink-0"
            />

            <button
              type="button"
              onClick={openInstallModal}
              title={t.nav.installApp}
              aria-label={t.nav.installApp}
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-[var(--border-subtle)] text-[11px] font-bold text-[var(--text-primary)] hover:border-[#d4af37] hover:text-[#d4af37] transition-all cursor-pointer shrink-0"
            >
              <Download className="w-3.5 h-3.5 text-[#d4af37]" />
              <span className="hidden xl:inline">{t.nav.installApp}</span>
            </button>
          </div>

          {/* CENTER: La Poupée Bantou Brand Emblem */}
          <a
            href="#boutique-3d"
            className="flex items-center justify-center shrink-0 group"
            aria-label="La Poupée Bantou Home"
          >
            <img
              src={logoSrc}
              alt="La Poupée Bantou Skin Care"
              className="h-10 sm:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </a>

          {/* RIGHT: FR/EN Switcher, Admin Lock, Menu, Cart & Order CTA */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            {/* FR | EN Language Toggle (CIAO Energy Style!) */}
            <div className="flex items-center rounded-full border border-[var(--border-subtle)] p-0.5 text-[11px] font-bold">
              <button
                onClick={() => setLanguage('fr')}
                className={`px-2 py-1 rounded-full transition-all cursor-pointer ${
                  language === 'fr'
                    ? 'bg-[#d4af37] text-[#140c04]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                FR
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`px-2 py-1 rounded-full transition-all cursor-pointer ${
                  language === 'en'
                    ? 'bg-[#d4af37] text-[#140c04]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                EN
              </button>
            </div>

            {/* Admin Studio Button (High-contrast in both Dark & Light modes!) */}
            <button
              type="button"
              onClick={openAdmin}
              title={t.nav.admin}
              aria-label={t.nav.admin}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full border border-[var(--border-glass)] text-[11px] font-bold text-[var(--text-primary)] hover:border-[#d4af37] hover:text-[#9a6d14] dark:hover:text-[#f5d276] transition-all cursor-pointer shrink-0"
            >
              <Shield className="w-3.5 h-3.5 text-[#9a6d14] dark:text-[#d4af37]" />
              <span className="hidden lg:inline">{t.nav.admin}</span>
            </button>

            {/* Menu Overlay Button */}
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border-subtle)] text-[11px] font-bold tracking-[0.14em] text-[var(--text-primary)] hover:border-[#d4af37] transition-all cursor-pointer"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              <span className="hidden lg:inline">{menuOpen ? t.nav.close : t.nav.menu}</span>
            </button>

            {/* Order CTA + Bag Counter */}
            <button
              onClick={() => openOrderModal()}
              className="btn-gold px-3.5 sm:px-4 py-2 rounded-full text-xs flex items-center gap-2 cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.nav.order}</span>
              {cartCount > 0 && (
                <span className="min-w-4.5 h-4.5 px-1 rounded-full bg-[#140c04] text-[#f5d276] text-[10px] font-extrabold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Frosted Glass Full-Screen Navigation Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-30 glass-panel-strong flex flex-col items-center justify-center p-6 animate-fade-in">
          <div className="max-w-lg w-full flex flex-col items-center text-center gap-5">
            <img src={logoSrc} alt="La Poupée Bantou" className="h-16 w-auto mb-2" />
            <div className="bantu-border-strip max-w-xs" />

            <nav className="flex flex-col items-center gap-4 my-2">
              {navItems.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight hover:text-[#d4af37] transition-colors flex items-center gap-3"
                >
                  <span className="text-xs font-mono text-[#d4af37]">0{idx + 1}</span>
                  <span>{item.label}</span>
                </a>
              ))}
            </nav>

            <div className="bantu-border-strip max-w-xs" />

            <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
              <button
                onClick={() => {
                  setMenuOpen(false);
                  openOrderModal();
                }}
                className="btn-gold px-6 py-3 rounded-full text-xs uppercase tracking-wider cursor-pointer"
              >
                {t.nav.order}
              </button>
              <button
                onClick={() => {
                  setMenuOpen(false);
                  openInstallModal();
                }}
                className="glass-pill px-5 py-3 rounded-full text-xs font-bold flex items-center gap-2 hover:border-[#d4af37] cursor-pointer"
              >
                <Smartphone className="w-4 h-4 text-[#d4af37]" />
                {t.hero.installBtn}
              </button>
              <button
                onClick={() => {
                  setMenuOpen(false);
                  openAdmin();
                }}
                className="glass-pill px-5 py-3 rounded-full text-xs font-bold flex items-center gap-2 hover:border-[#d4af37] cursor-pointer"
              >
                <Shield className="w-4 h-4 text-[#d4af37]" />
                {t.nav.admin}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
