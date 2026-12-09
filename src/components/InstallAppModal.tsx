import React, { useEffect, useState } from 'react';
import {
  Check,
  Compass,
  Copy,
  Download,
  MessageCircle,
  PlusSquare,
  Share,
  Smartphone,
  Sparkles,
  WifiOff,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { soundEngine } from '../audio/soundEngine';

export const InstallAppModal: React.FC = () => {
  const {
    isInstallModalOpen,
    closeInstallModal,
    isAppInstalled,
    canTriggerNativeInstall,
    triggerNativeInstall,
    language,
    settings,
  } = useStore();

  const [platformTab, setPlatformTab] = useState<'android' | 'ios'>('android');
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const isFr = language === 'fr';

  useEffect(() => {
    if (!isInstallModalOpen || typeof navigator === 'undefined') return;
    const ua = navigator.userAgent || '';
    const isIosDevice =
      /iphone|ipad|ipod/i.test(ua) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    setPlatformTab(isIosDevice ? 'ios' : 'android');
    setStatusNotice(null);
  }, [isInstallModalOpen]);

  if (!isInstallModalOpen) return null;

  const appUrl =
    typeof window !== 'undefined' && window.location.protocol.startsWith('http')
      ? window.location.origin
      : 'https://poupee-bantou.pages.dev';

  const handleAndroidInstall = async () => {
    soundEngine.playChime(2);
    const outcome = await triggerNativeInstall();
    if (outcome === 'accepted') {
      setStatusNotice(
        isFr
          ? 'Installation lancée ! L’icône La Poupée Bantou va apparaître sur votre écran d’accueil.'
          : 'Install started! La Poupée Bantou icon will appear on your home screen.'
      );
    } else if (outcome === 'dismissed') {
      setStatusNotice(
        isFr
          ? 'Installation annulée. Vous pouvez réessayer à tout moment ou installer via le menu ⋮ du navigateur.'
          : 'Install dismissed. You can retry anytime or install via browser menu ⋮.'
      );
    } else {
      setStatusNotice(
        isFr
          ? 'Sur Android Chrome : ouvrez le menu ⋮ en haut à droite puis appuyez sur « Installer l’application ».'
          : 'On Android Chrome: open the top-right ⋮ menu and tap "Install app".'
      );
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard?.writeText(appUrl);
      setCopied(true);
      soundEngine.playChime(1);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setStatusNotice(appUrl);
    }
  };

  const handleSendToPhone = () => {
    const cleanWa = settings.social.whatsappNumber.replace(/[^\d]/g, '');
    const msg = encodeURIComponent(
      isFr
        ? `Télécharge l’application mobile La Poupée Bantou (Android & iOS) ici : ${appUrl}`
        : `Install the La Poupée Bantou mobile app (Android & iOS) here: ${appUrl}`
    );
    window.open(`https://wa.me/${cleanWa}?text=${msg}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md"
      onClick={closeInstallModal}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl max-h-[92vh] overflow-y-auto glass-panel-strong rounded-3xl p-5 sm:p-7 border border-[#d4af37]/40 shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-4 mb-5 border-b border-[var(--border-subtle)]">
          <div className="flex items-center gap-3.5">
            <img
              src="./assets/logos/icon-192.png"
              alt="La Poupée Bantou App"
              width={56}
              height={56}
              className="w-14 h-14 rounded-2xl border border-[#d4af37]/50 shadow-md shrink-0"
            />
            <div>
              <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#d4af37] mb-0.5">
                <Smartphone className="w-3.5 h-3.5" />
                <span>{isFr ? 'APPLICATION MOBILE' : 'MOBILE APP'}</span>
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold leading-tight">
                {isFr ? 'Installer La Poupée Bantou' : 'Install La Poupée Bantou'}
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                {isFr
                  ? 'Version mobile rapide pour Android & iPhone (iOS)'
                  : 'Fast mobile app edition for Android & iPhone (iOS)'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeInstallModal}
            aria-label={isFr ? 'Fermer' : 'Close'}
            className="w-9 h-9 rounded-full glass-pill flex items-center justify-center hover:border-[#d4af37] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {isAppInstalled && (
          <div className="mb-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 px-4 py-3 text-xs font-semibold text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
            <Check className="w-4 h-4 shrink-0" />
            <span>
              {isFr
                ? 'L’application est déjà installée sur cet appareil !'
                : 'The app is already installed on this device!'}
            </span>
          </div>
        )}

        {/* Android vs iOS Platform Selector */}
        <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-black/10 dark:bg-black/35 border border-[var(--border-subtle)] mb-5">
          <button
            type="button"
            onClick={() => {
              setPlatformTab('android');
              setStatusNotice(null);
            }}
            className={`py-2.5 px-3 rounded-xl text-xs font-extrabold transition-all cursor-pointer flex items-center justify-center gap-2 ${
              platformTab === 'android'
                ? 'btn-gold shadow'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Download className="w-4 h-4" />
            <span>Android</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setPlatformTab('ios');
              setStatusNotice(null);
            }}
            className={`py-2.5 px-3 rounded-xl text-xs font-extrabold transition-all cursor-pointer flex items-center justify-center gap-2 ${
              platformTab === 'ios'
                ? 'btn-gold shadow'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span>iPhone / iPad (iOS)</span>
          </button>
        </div>

        {platformTab === 'android' ? (
          <div className="space-y-4">
            <button
              type="button"
              onClick={handleAndroidInstall}
              className="btn-gold w-full py-3.5 px-5 rounded-full text-sm flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>
                {canTriggerNativeInstall
                  ? isFr
                    ? 'Installer l’application Android maintenant'
                    : 'Install Android App Now'
                  : isFr
                  ? 'Installer la version Android (Chrome)'
                  : 'Install Android Edition (Chrome)'}
              </span>
            </button>

            <div className="rounded-2xl bg-black/5 dark:bg-white/5 border border-[var(--border-subtle)] p-4 space-y-2.5 text-xs">
              <div className="font-bold uppercase tracking-wider text-[#b8861e] dark:text-[#f5d276]">
                {isFr ? 'Installation directe en 3 gestes sur Android :' : 'Quick 3-step install on Android:'}
              </div>
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#d4af37]/20 text-[#b8861e] dark:text-[#f5d276] font-bold flex items-center justify-center shrink-0">
                  1
                </span>
                <span className="text-[var(--text-secondary)]">
                  {isFr
                    ? 'Ouvrez la boutique dans Google Chrome ou Samsung Internet sur votre téléphone.'
                    : 'Open the store in Google Chrome or Samsung Internet on your phone.'}
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#d4af37]/20 text-[#b8861e] dark:text-[#f5d276] font-bold flex items-center justify-center shrink-0">
                  2
                </span>
                <span className="text-[var(--text-secondary)]">
                  {isFr
                    ? 'Appuyez sur le bouton doré ci-dessus ou ouvrez le menu « ⋮ » en haut à droite.'
                    : 'Tap the gold button above or open the top-right "⋮" browser menu.'}
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#d4af37]/20 text-[#b8861e] dark:text-[#f5d276] font-bold flex items-center justify-center shrink-0">
                  3
                </span>
                <span className="text-[var(--text-secondary)]">
                  {isFr
                    ? 'Validez « Installer l’application » — elle s’ajoute à vos applis comme une vraie app Play Store.'
                    : 'Confirm "Install app" — it adds directly to your home screen and app drawer.'}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="rounded-2xl bg-black/5 dark:bg-white/5 border border-[var(--border-subtle)] p-4 space-y-3 text-xs">
              <div className="font-bold uppercase tracking-wider text-[#b8861e] dark:text-[#f5d276] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {isFr
                    ? 'Installation directe sur iPhone & iPad (Sans App Store) :'
                    : 'Direct iPhone & iPad install (No App Store needed):'}
                </span>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-xl bg-[#d4af37]/15 border border-[#d4af37]/35 flex items-center justify-center text-[#d4af37] shrink-0">
                  <Compass className="w-4 h-4" />
                </span>
                <div>
                  <div className="font-bold text-[var(--text-primary)]">
                    {isFr ? '1. Ouvrir dans Safari' : '1. Open in Safari'}
                  </div>
                  <p className="text-[var(--text-secondary)]">
                    {isFr
                      ? 'Assurez-vous d’ouvrir poupee-bantou.pages.dev avec Safari sur votre iPhone.'
                      : 'Make sure poupee-bantou.pages.dev is open inside Apple Safari.'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-xl bg-[#d4af37]/15 border border-[#d4af37]/35 flex items-center justify-center text-[#d4af37] shrink-0">
                  <Share className="w-4 h-4" />
                </span>
                <div>
                  <div className="font-bold text-[var(--text-primary)]">
                    {isFr ? '2. Toucher le bouton Partager' : '2. Tap the Share button'}
                  </div>
                  <p className="text-[var(--text-secondary)]">
                    {isFr
                      ? 'Appuyez sur l’icône Partager (carré avec la flèche vers le haut ↑) en bas de Safari.'
                      : 'Tap the Share icon (square with upward arrow ↑) in Safari’s bottom bar.'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-xl bg-[#d4af37]/15 border border-[#d4af37]/35 flex items-center justify-center text-[#d4af37] shrink-0">
                  <PlusSquare className="w-4 h-4" />
                </span>
                <div>
                  <div className="font-bold text-[var(--text-primary)]">
                    {isFr ? '3. Choisir « Sur l’écran d’accueil »' : '3. Select "Add to Home Screen"'}
                  </div>
                  <p className="text-[var(--text-secondary)]">
                    {isFr
                      ? 'Faites défiler, touchez « Sur l’écran d’accueil » puis « Ajouter » en haut à droite.'
                      : 'Scroll down, tap "Add to Home Screen", then tap "Add" in the top-right.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {statusNotice && (
          <div className="mt-4 rounded-xl bg-[#d4af37]/15 border border-[#d4af37]/45 px-3.5 py-2.5 text-xs font-semibold text-[#8f6415] dark:text-[#f5d276]">
            ✦ {statusNotice}
          </div>
        )}

        {/* Quick Send-to-Mobile Bar + Offline Guarantee */}
        <div className="mt-5 pt-4 border-t border-[var(--border-subtle)] space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyLink}
              className="flex-1 glass-pill py-2.5 px-3.5 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 hover:border-[#d4af37] cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5 text-[#d4af37]" />}
              <span>
                {copied
                  ? isFr
                    ? 'Lien copié !'
                    : 'Link copied!'
                  : isFr
                  ? 'Copier le lien mobile'
                  : 'Copy mobile link'}
              </span>
            </button>
            <button
              type="button"
              onClick={handleSendToPhone}
              className="flex-1 py-2.5 px-3.5 rounded-full bg-[#158a43]/90 hover:bg-[#19a852] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>{isFr ? 'Envoyer vers mon téléphone' : 'Send to my phone'}</span>
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 text-[11px] text-[var(--text-muted)]">
            <WifiOff className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
            <span>
              {isFr
                ? 'Mode plein écran avec mise en cache intelligente (fonctionne sur connexion faible).'
                : 'Fullscreen app experience with smart offline caching for weak connections.'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
