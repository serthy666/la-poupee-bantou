import React, { useState } from 'react';
import {
  Check,
  Download,
  Edit3,
  Film,
  Flame,
  Lock,
  Megaphone,
  Package,
  Plus,
  RotateCcw,
  Save,
  Settings,
  ShoppingBag,
  Trash2,
  Upload,
  X,
  ImageIcon,
  Link2,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getTranslations } from '../i18n/translations';
import { PROMO_PRESETS, DEFAULT_PRODUCTS } from '../data/defaultData';
import type {
  BottleShape,
  CompositionIcon,
  Product,
  ProductCategoryId,
  PromoBannerConfig,
  VideoReel,
} from '../types';

function createBlankProduct(): Product {
  return {
    id: `prod-${Date.now()}`,
    sku: `LPB-${Math.floor(100 + Math.random() * 900)}`,
    name: { fr: 'Nouveau Soin Corporel', en: 'New Body Care Ritual' },
    shortName: { fr: 'NOUVEAU SOIN', en: 'NEW RITUAL' },
    tagline: { fr: 'Soin naturel afro-moderne', en: 'Afro-modern natural care' },
    description: {
      fr: 'Formule corporelle naturelle inspirée de nos racines africaines.',
      en: 'Natural body care formula inspired by African roots.',
    },
    usage: {
      fr: 'Appliquer matin et soir sur peau propre.',
      en: 'Apply morning and evening onto clean skin.',
    },
    volume: '250 ml',
    category: 'hydratation',
    shelfId: 'shelf-glow',
    bottleShape: 'pump',
    priceXaf: 10000,
    discountPercent: 0,
    image: './assets/images/lait-hydratant.webp',
    hoverMedia: './assets/hover/hover-lait-hydratant.webp',
    accentColor: '#D4AF37',
    secondaryColor: '#F5E7C6',
    labelStyle: 'ivory-gold',
    inStock: true,
    featured: false,
    composition: [
      {
        id: `c-${Date.now()}-1`,
        icon: 'leaf',
        badge: { fr: 'ACTIF 01 • HYDRATATION', en: 'ACTIVE 01 • HYDRATION' },
        title: { fr: 'ACIDE HYALURONIQUE', en: 'HYALURONIC ACID' },
        subtitle: { fr: 'Hydratation intense', en: 'Deep hydration' },
        description: {
          fr: 'Capte et retient durablement l’eau au cœur de l’épiderme.',
          en: 'Locks moisture deep inside the epidermis.',
        },
        highlightColor: '#F5D276',
      },
      {
        id: `c-${Date.now()}-2`,
        icon: 'droplet',
        badge: { fr: 'ACTIF 02 • ÉCLAT', en: 'ACTIVE 02 • RADIANCE' },
        title: { fr: 'NIACINAMIDE', en: 'NIACINAMIDE' },
        subtitle: { fr: 'Unifie le teint', en: 'Evens skin tone' },
        description: {
          fr: 'Renforce la barrière cutanée et ravive la luminosité naturelle.',
          en: 'Strengthens the barrier and revives natural radiance.',
        },
        highlightColor: '#E7B14A',
      },
      {
        id: `c-${Date.now()}-3`,
        icon: 'sparkles',
        badge: { fr: 'ACTIF ÉCLAT 3', en: 'GLOW ACTIVE 3' },
        title: { fr: 'VITAMINE E & B3', en: 'VITAMIN E & B3' },
        subtitle: { fr: 'Uniformité naturelle', en: 'Natural even tone' },
        description: {
          fr: 'Ravive la luminosité naturelle et protège du stress oxydatif.',
          en: 'Revives natural radiance and shields against oxidative stress.',
        },
        highlightColor: '#DFB968',
      },
      {
        id: `c-${Date.now()}-4`,
        icon: 'shield',
        badge: { fr: 'FORMULE SÛRE 4', en: 'CLEAN FORMULA 4' },
        title: { fr: 'SANS HYDROQUINONE', en: 'HYDROQUINONE FREE' },
        subtitle: { fr: 'Haute tolérance', en: 'High tolerance' },
        description: {
          fr: 'Respecte toutes les carnations au quotidien.',
          en: 'Respects every skin tone daily.',
        },
        highlightColor: '#C8A24A',
      },
    ],
  };
}

export const AdminDashboard: React.FC = () => {
  const {
    isAdminOpen,
    closeAdmin,
    language,
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    promoBanner,
    updatePromoBanner,
    settings,
    updateSettings,
    orders,
    reviews,
    deleteReview,
    reels,
    updateReels,
    brandFilm,
    updateBrandFilm,
    uploadVideoFile,
    resolveVideoUrl,
    uploadMediaFile,
    resolveMediaUrl,
    formatPrice,
    resetAllData,
    exportBackupJson,
  } = useStore();
  const t = getTranslations(language);

  const [unlocked, setUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  const [tab, setTab] = useState<'products' | 'videos' | 'promos' | 'settings' | 'orders'>('products');

  // Product Editor State
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isNewProduct, setIsNewProduct] = useState(false);
  const [compEditLang, setCompEditLang] = useState<'fr' | 'en'>('fr');
  // Video Reel Editor State
  const [editingReel, setEditingReel] = useState<VideoReel | null>(null);
  const [isNewReel, setIsNewReel] = useState(false);
  const [uploadingVideo, setUploadingVideo] = useState<string | null>(null);
  const [savedToast, setSavedToast] = useState<string | null>(null);
  const [uploadingProductMedia, setUploadingProductMedia] = useState<'image' | 'hoverMedia' | null>(
    null
  );
  const [mediaError, setMediaError] = useState<string | null>(null);
  const [hoverPreviewActive, setHoverPreviewActive] = useState(false);

  if (!isAdminOpen) return null;

  const showToast = (msg: string) => {
    setSavedToast(msg);
    setTimeout(() => setSavedToast(null), 2600);
  };

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === settings.adminPin) {
      setUnlocked(true);
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
  const ACCEPTED_IMAGE_EXT = /\.(jpe?g|png|gif|webp)$/i;
  const MAX_IMAGE_BYTES = 25 * 1024 * 1024;

  // Stores product photos / GIFs in IndexedDB (idb://...) so large files never exceed the localStorage quota
  const handleProductMediaUpload = async (
    field: 'image' | 'hoverMedia',
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const input = e.target;
    const file = input.files?.[0];
    input.value = '';
    if (!file || !editingProduct) return;
    if (!ACCEPTED_IMAGE_TYPES.includes(file.type) && !ACCEPTED_IMAGE_EXT.test(file.name)) {
      setMediaError('Format non pris en charge. Utilisez JPG, PNG, GIF ou WebP.');
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setMediaError('Fichier trop lourd (max 25 Mo). Compressez l’image ou le GIF.');
      return;
    }
    setMediaError(null);
    setUploadingProductMedia(field);
    try {
      const ref = await uploadMediaFile(file);
      setEditingProduct((prev) => (prev ? { ...prev, [field]: ref } : prev));
      showToast(
        field === 'image'
          ? 'Première image chargée — cliquez sur Enregistrer.'
          : 'Deuxième image (survol) chargée — cliquez sur Enregistrer.'
      );
    } catch {
      setMediaError('Échec de l’enregistrement du fichier. Réessayez.');
    } finally {
      setUploadingProductMedia(null);
    }
  };

  const describeMediaSource = (url?: string): string => {
    if (!url) return 'Aucune';
    if (url.startsWith('idb://')) return 'Fichier importé (stocké sur cet appareil)';
    if (url.startsWith('data:')) return 'Fichier importé (intégré)';
    return url;
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    if (isNewProduct) {
      addProduct(editingProduct);
    } else {
      updateProduct(editingProduct);
    }
    setEditingProduct(null);
    setIsNewProduct(false);
    showToast(
      language === 'fr'
        ? 'Produit enregistré et synchronisé sur les étagères !'
        : 'Product saved and synced to shelves!'
    );
  };

  const handleApplyPreset = (key: keyof typeof PROMO_PRESETS) => {
    const preset = PROMO_PRESETS[key];
    updatePromoBanner({
      ...promoBanner,
      ...preset,
      enabled: true,
    });
    showToast(`Campagne « ${preset.presetName} » activée en direct !`);
  };

  const handleExport = () => {
    const json = exportBackupJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `la-poupee-bantou-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleBrandFilmVideoUpload = async (
    field: 'videoUrl' | 'verticalVideoUrl',
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingVideo(field);
    try {
      const ref = await uploadVideoFile(file);
      updateBrandFilm({ ...brandFilm, [field]: ref });
      showToast(
        language === 'fr'
          ? `Vidéo « ${file.name} » chargée et enregistrée !`
          : `Video "${file.name}" uploaded and saved!`
      );
    } finally {
      setUploadingVideo(null);
      e.target.value = '';
    }
  };

  const handleBrandFilmPosterUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateBrandFilm({ ...brandFilm, posterUrl: reader.result });
        showToast(language === 'fr' ? 'Image de couverture mise à jour !' : 'Poster image updated!');
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleReelVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingReel) return;
    setUploadingVideo('reel');
    try {
      const ref = await uploadVideoFile(file);
      setEditingReel({ ...editingReel, videoUrl: ref });
      showToast(
        language === 'fr'
          ? `Vidéo « ${file.name} » prête — cliquez sur Enregistrer.`
          : `Video "${file.name}" ready — click Save.`
      );
    } finally {
      setUploadingVideo(null);
      e.target.value = '';
    }
  };

  const handleReelPosterUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingReel) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setEditingReel({ ...editingReel, posterUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSaveReel = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingReel) return;
    if (isNewReel) {
      updateReels([editingReel, ...reels]);
    } else {
      updateReels(reels.map((r) => (r.id === editingReel.id ? editingReel : r)));
    }
    setEditingReel(null);
    setIsNewReel(false);
    showToast(
      language === 'fr' ? 'Vidéo enregistrée et publiée sur le site !' : 'Video saved and live on site!'
    );
  };

  const createBlankReel = (): VideoReel => ({
    id: `reel-${Date.now()}`,
    productId: products[0]?.id || 'lait-hydratant-250',
    title: { fr: 'Nouvelle Vidéo Soin', en: 'New Product Video' },
    caption: {
      fr: 'Découvrez la texture et l’éclat de ce soin naturel.',
      en: 'Discover the texture and glow of this natural ritual.',
    },
    badge: { fr: 'NOUVEAUTÉ', en: 'NEW' },
    videoUrl: './assets/videos/film-publicitaire-bantou.mp4',
    posterUrl: products[0]?.image || './assets/images/lait-hydratant.webp',
    duration: '0:28',
  });

  return (
    <div className="fixed inset-0 z-[60] bg-black/82 backdrop-blur-xl flex items-center justify-center p-2 sm:p-6 overflow-y-auto">
      {!unlocked ? (
        <div className="w-full max-w-md glass-panel-strong rounded-3xl p-7 sm:p-9 border border-[#d4af37]/40 text-center">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#d4af37]/15 border border-[#d4af37]/45 flex items-center justify-center mb-4">
            <Lock className="w-6 h-6 text-[#d4af37]" />
          </div>
          <h2 className="font-display text-2xl font-extrabold mb-2">{t.admin.lockTitle}</h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] mb-6">
            {t.admin.lockSubtitle}
          </p>

          <form onSubmit={handleUnlock} className="space-y-3.5">
            <input
              type="password"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder={t.admin.pinPlaceholder}
              autoFocus
              className="w-full px-4 py-3 rounded-xl bg-black/25 border border-[var(--border-glass)] focus:border-[#d4af37] outline-none text-center text-sm tracking-widest"
            />
            {pinError && (
              <div className="text-xs text-red-400">
                {language === 'fr' ? 'Mot de passe incorrect.' : 'Incorrect password.'}
              </div>
            )}
            <button
              type="submit"
              className="btn-gold w-full py-3 rounded-full text-xs uppercase tracking-wider cursor-pointer"
            >
              {t.admin.unlockBtn}
            </button>
          </form>

          <div className="mt-4 pt-4 border-t border-[var(--border-subtle)] flex flex-col items-center gap-2">
            <span className="text-[11px] text-[var(--text-muted)]">
              {t.admin.demoHint}
            </span>
            <button
              onClick={closeAdmin}
              className="text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              {t.admin.closeAdmin}
            </button>
          </div>
        </div>
      ) : (
        <div className="w-full max-w-6xl max-h-[93vh] flex flex-col glass-panel-strong rounded-3xl border border-[#d4af37]/35 overflow-hidden">
          {/* Admin Header */}
          <div className="px-5 sm:px-7 py-4 border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3 bg-black/25">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#d4af37]">
                BACK-OFFICE TEMPS RÉEL • SYNCHRONISÉ AVEC LES ÉTAGÈRES
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold">
                {t.admin.title}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleExport}
                className="glass-pill px-3 py-2 rounded-full text-xs font-semibold flex items-center gap-1.5 hover:border-[#d4af37] cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-[#d4af37]" />
                <span className="hidden sm:inline">{t.admin.exportJson}</span>
              </button>
              <button
                onClick={() => {
                  resetAllData();
                  showToast('Catalogue & paramètres réinitialisés !');
                }}
                className="glass-pill px-3 py-2 rounded-full text-xs font-semibold flex items-center gap-1.5 hover:border-amber-400 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t.admin.resetDefault}</span>
              </button>
              <button
                onClick={closeAdmin}
                className="btn-gold px-4 py-2 rounded-full text-xs flex items-center gap-1.5 cursor-pointer"
              >
                <X className="w-4 h-4" />
                <span>{t.admin.closeAdmin}</span>
              </button>
            </div>
          </div>

          {/* Admin Tabs Bar */}
          <div className="px-5 sm:px-7 py-3 border-b border-[var(--border-subtle)] flex flex-wrap items-center gap-2">
            {[
              { id: 'products', label: t.admin.tabs.products, icon: Package },
              { id: 'videos', label: `${t.admin.tabs.videos} (${reels.length + 1})`, icon: Film },
              { id: 'promos', label: t.admin.tabs.promos, icon: Megaphone },
              { id: 'settings', label: t.admin.tabs.settings, icon: Settings },
              { id: 'orders', label: `${t.admin.tabs.orders} (${orders.length})`, icon: ShoppingBag },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setTab(item.id as typeof tab)}
                  className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 transition cursor-pointer ${
                    tab === item.id
                      ? 'btn-gold'
                      : 'glass-pill text-[var(--text-secondary)] hover:border-[#d4af37]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}

            {savedToast && (
              <span className="ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 text-xs font-semibold">
                <Check className="w-3.5 h-3.5" />
                {savedToast}
              </span>
            )}
          </div>

          {/* Admin Scrollable Body */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-7">
            {/* TAB 1: PRODUCTS CRUD */}
            {tab === 'products' && (
              <div className="space-y-5">
                {!editingProduct ? (
                  <>
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                        {products.length}{' '}
                        {language === 'fr'
                          ? 'soins corporels actifs sur vos étagères rotatives.'
                          : 'body care products live on your rotating shelves.'}
                      </p>
                      <button
                        onClick={() => {
                          setIsNewProduct(true);
                          setEditingProduct(createBlankProduct());
                        }}
                        className="btn-gold px-4 py-2.5 rounded-full text-xs flex items-center gap-2 cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                        <span>{t.admin.addProduct}</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {products.map((prod) => (
                        <div
                          key={prod.id}
                          className="glass-panel rounded-2xl p-4 flex items-center gap-4"
                        >
                          <img
                            src={resolveMediaUrl(prod.image)}
                            alt={prod.name.fr}
                            className="w-18 h-18 rounded-xl object-cover shrink-0 border border-[var(--border-subtle)]"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-0.5">
                              <span className="font-bold text-sm truncate">
                                {prod.name[language]}
                              </span>
                              {prod.discountPercent > 0 && (
                                <span className="px-1.5 py-0.5 rounded-full bg-[#c86d44] text-white text-[10px] font-bold">
                                  -{prod.discountPercent}%
                                </span>
                              )}
                            </div>
                            <div className="text-xs text-[var(--text-muted)]">
                              {prod.volume} • {prod.category} • Format : {prod.bottleShape}
                            </div>
                            <div className="font-display font-extrabold text-sm text-[#d4af37] mt-1">
                              {formatPrice(prod.priceXaf)}
                            </div>
                          </div>

                          <div className="flex flex-col gap-1.5">
                            <button
                              onClick={() => {
                                setIsNewProduct(false);
                                setEditingProduct({ ...prod });
                              }}
                              className="glass-pill px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 hover:border-[#d4af37] cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                              <span>{t.admin.edit}</span>
                            </button>
                            <button
                              onClick={() => {
                                if (products.length <= 1) return;
                                deleteProduct(prod.id);
                                showToast('Produit supprimé');
                              }}
                              className="px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 text-red-400 hover:bg-red-500/15 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>{t.admin.delete}</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <form onSubmit={handleSaveProduct} className="space-y-5">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-lg font-extrabold">
                        {isNewProduct ? t.admin.addProduct : `${t.admin.edit} — ${editingProduct.name.fr}`}
                      </h3>
                      <button
                        type="button"
                        onClick={() => setEditingProduct(null)}
                        className="text-xs text-[var(--text-muted)] hover:text-white cursor-pointer"
                      >
                        {t.admin.cancel}
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[var(--text-muted)] mb-1">
                          Nom complet du soin (FR)
                        </label>
                        <input
                          required
                          value={editingProduct.name.fr}
                          onChange={(e) =>
                            setEditingProduct({
                              ...editingProduct,
                              name: { ...editingProduct.name, fr: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[var(--text-muted)] mb-1">
                          Full Product Name (EN)
                        </label>
                        <input
                          required
                          value={editingProduct.name.en}
                          onChange={(e) =>
                            setEditingProduct({
                              ...editingProduct,
                              name: { ...editingProduct.name, en: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[var(--text-muted)] mb-1">
                          Référence SKU (ex: LPB-LH-250)
                        </label>
                        <input
                          value={editingProduct.sku}
                          onChange={(e) =>
                            setEditingProduct({ ...editingProduct, sku: e.target.value })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[var(--text-muted)] mb-1">
                          Titre inscrit sur le flacon (FR)
                        </label>
                        <input
                          required
                          value={editingProduct.shortName.fr}
                          onChange={(e) =>
                            setEditingProduct({
                              ...editingProduct,
                              shortName: { ...editingProduct.shortName, fr: e.target.value },
                            })
                          }
                          placeholder="ex: LAIT HYDRATANT"
                          className="w-full px-3 py-2 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-sm font-bold"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[var(--text-muted)] mb-1">
                          Title Printed on Bottle (EN)
                        </label>
                        <input
                          required
                          value={editingProduct.shortName.en}
                          onChange={(e) =>
                            setEditingProduct({
                              ...editingProduct,
                              shortName: { ...editingProduct.shortName, en: e.target.value },
                            })
                          }
                          placeholder="e.g. HYDRATING MILK"
                          className="w-full px-3 py-2 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-sm font-bold"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[var(--text-muted)] mb-1">
                          Volume / Poids inscrit (ex: 250 ml)
                        </label>
                        <input
                          value={editingProduct.volume}
                          onChange={(e) =>
                            setEditingProduct({ ...editingProduct, volume: e.target.value })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[var(--text-muted)] mb-1">
                          Accroche / Sous-titre sur le flacon (FR)
                        </label>
                        <input
                          value={editingProduct.tagline.fr}
                          onChange={(e) =>
                            setEditingProduct({
                              ...editingProduct,
                              tagline: { ...editingProduct.tagline, fr: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[var(--text-muted)] mb-1">
                          Tagline Printed on Bottle (EN)
                        </label>
                        <input
                          value={editingProduct.tagline.en}
                          onChange={(e) =>
                            setEditingProduct({
                              ...editingProduct,
                              tagline: { ...editingProduct.tagline, en: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[var(--text-muted)] mb-1">
                          Couleur / Style du flacon
                        </label>
                        <select
                          value={editingProduct.labelStyle}
                          onChange={(e) =>
                            setEditingProduct({
                              ...editingProduct,
                              labelStyle: e.target.value as Product['labelStyle'],
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-sm"
                        >
                          <option value="ivory-gold">Blanc Porcelaine & Or</option>
                          <option value="amber-gold">Beige Doré & Or (Gel Douche)</option>
                          <option value="cream-noir">Crème & Noir</option>
                          <option value="ebony-white">Noir Mat & Blanc (Savon Noir)</option>
                          <option value="ivory-noir">Ivoire & Noir</option>
                          <option value="crystal-gold">Cristal & Or (Sérum)</option>
                          <option value="ebony-gold">Noir & Or Prestige (Lait Noir & Or)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[var(--text-muted)] mb-1">
                          Prix ({settings.currencySymbol})
                        </label>
                        <input
                          type="number"
                          min={0}
                          step={100}
                          value={editingProduct.priceXaf}
                          onChange={(e) =>
                            setEditingProduct({
                              ...editingProduct,
                              priceXaf: Number(e.target.value),
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[var(--text-muted)] mb-1">
                          Réduction produit (%)
                        </label>
                        <input
                          type="number"
                          min={0}
                          max={80}
                          value={editingProduct.discountPercent}
                          onChange={(e) =>
                            setEditingProduct({
                              ...editingProduct,
                              discountPercent: Number(e.target.value),
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[var(--text-muted)] mb-1">
                          Type de soin corporel
                        </label>
                        <select
                          value={editingProduct.category}
                          onChange={(e) =>
                            setEditingProduct({
                              ...editingProduct,
                              category: e.target.value as ProductCategoryId,
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-sm"
                        >
                          <option value="nettoyage">Nettoyage & Douche</option>
                          <option value="exfoliation">Exfoliation & Gommage</option>
                          <option value="hydratation">Hydratation Corps</option>
                          <option value="soins-cibles">Soins Ciblés (Sérums / Crèmes)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[var(--text-muted)] mb-1">
                          Étagère assignée
                        </label>
                        <select
                          value={editingProduct.shelfId}
                          onChange={(e) =>
                            setEditingProduct({
                              ...editingProduct,
                              shelfId: e.target.value as Product['shelfId'],
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-sm"
                        >
                          <option value="shelf-cleanse">Étagère Purification (Douche / Savon)</option>
                          <option value="shelf-glow">Étagère Éclat (Lait / Sérum / Crème)</option>
                          <option value="shelf-signature">Étagère Royale</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[var(--text-muted)] mb-1">
                          Silhouette Flacon / Pot
                        </label>
                        <select
                          value={editingProduct.bottleShape}
                          onChange={(e) =>
                            setEditingProduct({
                              ...editingProduct,
                              bottleShape: e.target.value as BottleShape,
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-sm"
                        >
                          <option value="pump">Flacon Pompe (Lait Hydratant)</option>
                          <option value="shower-gold">Flacon Douche Or (500g)</option>
                          <option value="shower-classic">Flacon Douche Classique</option>
                          <option value="wood-jar">Pot Noir & Couvercle Bois (Savon Noir)</option>
                          <option value="black-jar">Pot Blanc & Couvercle Noir (Gommage)</option>
                          <option value="cream-jar">Pot Bas Crème (Anti-Acnée)</option>
                          <option value="dropper">Flacon Pipette Cristal (Sérum)</option>
                        </select>
                      </div>

                    </div>

                    {/* Dual product media editor: 1st image (main photo) + 2nd image (hover reveal) — JPG / PNG / GIF / WebP */}
                    <div className="rounded-2xl border border-[#d4af37]/40 bg-[#d4af37]/5 p-4 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <ImageIcon className="w-4 h-4 text-[#d4af37]" />
                          <span className="text-xs font-extrabold uppercase tracking-[0.15em] text-[#d4af37]">
                            Images du produit
                          </span>
                        </div>
                        <div className="flex gap-1.5">
                          {['JPG', 'PNG', 'GIF', 'WebP'].map((fmt) => (
                            <span
                              key={fmt}
                              className="px-2 py-0.5 rounded-full text-[10px] font-bold border border-[#d4af37]/50 text-[#d4af37]"
                            >
                              {fmt}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {(
                          [
                            {
                              field: 'image' as const,
                              title: 'Première image — Photo principale',
                              hint: 'Visible par défaut sur la fiche produit.',
                            },
                            {
                              field: 'hoverMedia' as const,
                              title: 'Deuxième image — Au survol du curseur',
                              hint: 'Apparaît quand on pose le curseur (photo ou GIF animé).',
                            },
                          ]
                        ).map(({ field, title, hint }) => {
                          const rawValue = editingProduct[field] || '';
                          const previewSrc = resolveMediaUrl(rawValue);
                          const savedValue =
                            products.find((p) => p.id === editingProduct.id)?.[field] || '';
                          const defaultValue =
                            DEFAULT_PRODUCTS.find((p) => p.id === editingProduct.id)?.[field] || '';
                          const isUploading = uploadingProductMedia === field;
                          return (
                            <div
                              key={field}
                              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 p-3 space-y-2.5"
                            >
                              <div>
                                <div className="text-[11px] font-bold uppercase text-[var(--text-primary)]">
                                  {title}
                                </div>
                                <div className="text-[10px] text-[var(--text-muted)]">{hint}</div>
                              </div>

                              <div className="relative aspect-square rounded-xl overflow-hidden bg-[#f5eee1] border border-[var(--border-subtle)] flex items-center justify-center">
                                {previewSrc ? (
                                  <img
                                    src={previewSrc}
                                    alt={title}
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  <span className="text-[11px] text-[#8a7a5c] px-4 text-center">
                                    {field === 'hoverMedia'
                                      ? 'Aucune deuxième image — pas d’effet au survol'
                                      : 'Aucune image'}
                                  </span>
                                )}
                                {isUploading && (
                                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-xs font-bold text-white">
                                    Chargement…
                                  </div>
                                )}
                              </div>

                              <div className="text-[10px] text-[var(--text-muted)] truncate" title={rawValue}>
                                Source : {describeMediaSource(rawValue)}
                              </div>

                              <div className="flex flex-wrap gap-2">
                                <label
                                  className={`btn-gold inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-[11px] font-bold cursor-pointer ${
                                    isUploading ? 'opacity-60 pointer-events-none' : ''
                                  }`}
                                >
                                  <Upload className="w-3.5 h-3.5" />
                                  <span>{rawValue ? 'Remplacer' : 'Ajouter'}</span>
                                  <input
                                    type="file"
                                    accept="image/jpeg,image/png,image/gif,image/webp,.jpg,.jpeg,.png,.gif,.webp"
                                    onChange={(e) => handleProductMediaUpload(field, e)}
                                    className="hidden"
                                  />
                                </label>
                                {savedValue && rawValue !== savedValue && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setEditingProduct({ ...editingProduct, [field]: savedValue })
                                    }
                                    className="glass-pill inline-flex items-center gap-1 px-3 py-2 rounded-xl text-[11px] font-bold cursor-pointer hover:border-[#d4af37]"
                                  >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                    Annuler
                                  </button>
                                )}
                                {defaultValue && rawValue !== defaultValue && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setEditingProduct({ ...editingProduct, [field]: defaultValue })
                                    }
                                    className="glass-pill inline-flex items-center gap-1 px-3 py-2 rounded-xl text-[11px] font-bold cursor-pointer hover:border-[#d4af37]"
                                  >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                    Image d’origine
                                  </button>
                                )}
                                {field === 'hoverMedia' && rawValue && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setEditingProduct({ ...editingProduct, hoverMedia: '' })
                                    }
                                    className="glass-pill inline-flex items-center gap-1 px-3 py-2 rounded-xl text-[11px] font-bold text-red-400 cursor-pointer hover:border-red-400"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                    Retirer
                                  </button>
                                )}
                              </div>

                              <div className="flex items-center gap-2">
                                <Link2 className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />
                                <input
                                  value={rawValue.startsWith('idb://') || rawValue.startsWith('data:') ? '' : rawValue}
                                  placeholder="…ou collez une URL (https://… .jpg / .png / .gif)"
                                  onChange={(e) =>
                                    setEditingProduct({ ...editingProduct, [field]: e.target.value })
                                  }
                                  className="flex-1 px-3 py-2 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-xs"
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {mediaError && (
                        <div className="text-xs font-semibold text-red-400">{mediaError}</div>
                      )}

                      {/* Interactive hover test: Image 1 ↔ Image 2 */}
                      <div className="flex flex-col sm:flex-row items-center gap-4">
                        <div
                          onMouseEnter={() => setHoverPreviewActive(true)}
                          onMouseLeave={() => setHoverPreviewActive(false)}
                          onClick={() => setHoverPreviewActive((v) => !v)}
                          className="relative w-40 aspect-[4/4.3] rounded-2xl overflow-hidden bg-[#f5eee1] border border-[#d4af37]/50 cursor-pointer shrink-0"
                        >
                          {resolveMediaUrl(editingProduct.image) && (
                            <img
                              src={resolveMediaUrl(editingProduct.image)}
                              alt="Image 1"
                              className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ${
                                hoverPreviewActive && editingProduct.hoverMedia ? 'opacity-0 scale-105' : 'opacity-100'
                              }`}
                            />
                          )}
                          {editingProduct.hoverMedia && resolveMediaUrl(editingProduct.hoverMedia) && (
                            <img
                              src={resolveMediaUrl(editingProduct.hoverMedia)}
                              alt="Image 2"
                              className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ${
                                hoverPreviewActive ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                              }`}
                            />
                          )}
                          <span className="absolute bottom-1.5 left-1.5 px-2 py-0.5 rounded-full bg-black/60 text-[10px] font-bold text-white">
                            {hoverPreviewActive && editingProduct.hoverMedia ? 'Image 2' : 'Image 1'}
                          </span>
                        </div>
                        <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                          <strong className="text-[#d4af37]">Test du survol :</strong> posez le curseur
                          (ou touchez sur mobile) l’aperçu pour voir la transition Image 1 ↔ Image 2,
                          exactement comme sur la boutique. Les fichiers importés sont enregistrés sur
                          cet appareil ; cliquez sur <strong>Enregistrer</strong> pour appliquer.
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[var(--text-muted)] mb-1">
                          Description (FR)
                        </label>
                        <textarea
                          rows={2}
                          value={editingProduct.description.fr}
                          onChange={(e) =>
                            setEditingProduct({
                              ...editingProduct,
                              description: { ...editingProduct.description, fr: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[var(--text-muted)] mb-1">
                          Description (EN)
                        </label>
                        <textarea
                          rows={2}
                          value={editingProduct.description.en}
                          onChange={(e) =>
                            setEditingProduct({
                              ...editingProduct,
                              description: { ...editingProduct.description, en: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[var(--text-muted)] mb-1">
                          Mode d’emploi (FR)
                        </label>
                        <textarea
                          rows={2}
                          value={editingProduct.usage.fr}
                          onChange={(e) =>
                            setEditingProduct({
                              ...editingProduct,
                              usage: { ...editingProduct.usage, fr: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[var(--text-muted)] mb-1">
                          How to Use / Directions (EN)
                        </label>
                        <textarea
                          rows={2}
                          value={editingProduct.usage.en}
                          onChange={(e) =>
                            setEditingProduct({
                              ...editingProduct,
                              usage: { ...editingProduct.usage, en: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-sm"
                        />
                      </div>
                    </div>

                    {/* Editable 4 Glowing Composition Bands (all inscriptions engraved on back of product!) */}
                    <div className="space-y-3 pt-3 border-t border-[var(--border-subtle)]">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="text-xs font-bold uppercase tracking-wider text-[#d4af37]">
                          Inscriptions Gravées au Dos — 4 Zones de Composition
                        </div>
                        <div className="inline-flex items-center gap-1 p-1 rounded-full bg-black/30 border border-[var(--border-subtle)]">
                          <button
                            type="button"
                            onClick={() => setCompEditLang('fr')}
                            className={`px-3 py-1 rounded-full text-[11px] font-bold cursor-pointer ${
                              compEditLang === 'fr' ? 'btn-gold' : 'text-[var(--text-secondary)]'
                            }`}
                          >
                            Français (FR)
                          </button>
                          <button
                            type="button"
                            onClick={() => setCompEditLang('en')}
                            className={`px-3 py-1 rounded-full text-[11px] font-bold cursor-pointer ${
                              compEditLang === 'en' ? 'btn-gold' : 'text-[var(--text-secondary)]'
                            }`}
                          >
                            English (EN)
                          </button>
                        </div>
                      </div>

                      {/* Editable Back Label Header */}
                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[var(--text-muted)] mb-1">
                          En-tête gravé au dos ({compEditLang.toUpperCase()})
                        </label>
                        <input
                          value={
                            editingProduct.backHeader?.[compEditLang] ??
                            (compEditLang === 'fr' ? 'COMPOSITION ACTIVE' : 'ACTIVE COMPOSITION')
                          }
                          onChange={(e) =>
                            setEditingProduct({
                              ...editingProduct,
                              backHeader: {
                                fr:
                                  compEditLang === 'fr'
                                    ? e.target.value
                                    : editingProduct.backHeader?.fr ?? 'COMPOSITION ACTIVE',
                                en:
                                  compEditLang === 'en'
                                    ? e.target.value
                                    : editingProduct.backHeader?.en ?? 'ACTIVE COMPOSITION',
                              },
                            })
                          }
                          className="w-full sm:max-w-sm px-3 py-2 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-xs font-bold uppercase"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {editingProduct.composition.map((band, idx) => (
                          <div
                            key={band.id}
                            className="rounded-2xl bg-black/20 border border-[var(--border-subtle)] p-3.5 space-y-2"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[10px] font-bold text-[#d4af37]">
                                ACTIF 0{idx + 1} ({compEditLang.toUpperCase()})
                              </span>
                              <div className="flex items-center gap-2">
                                <select
                                  value={band.icon}
                                  onChange={(e) => {
                                    const next = [
                                      ...editingProduct.composition,
                                    ] as Product['composition'];
                                    next[idx] = {
                                      ...band,
                                      icon: e.target.value as CompositionIcon,
                                    };
                                    setEditingProduct({ ...editingProduct, composition: next });
                                  }}
                                  className="px-2 py-1 rounded-lg bg-[#1a130c] border border-[var(--border-subtle)] text-[10px] text-white"
                                >
                                  <option value="leaf">Feuille</option>
                                  <option value="droplet">Goutte</option>
                                  <option value="sparkles">Éclat</option>
                                  <option value="shield">Bouclier</option>
                                </select>
                                <input
                                  type="color"
                                  value={band.highlightColor || '#F5D276'}
                                  onChange={(e) => {
                                    const next = [
                                      ...editingProduct.composition,
                                    ] as Product['composition'];
                                    next[idx] = { ...band, highlightColor: e.target.value };
                                    setEditingProduct({ ...editingProduct, composition: next });
                                  }}
                                  title="Couleur d'éclairage"
                                  className="w-7 h-6 rounded cursor-pointer bg-transparent border-0"
                                />
                              </div>
                            </div>

                            <input
                              value={band.badge[compEditLang]}
                              onChange={(e) => {
                                const next = [
                                  ...editingProduct.composition,
                                ] as Product['composition'];
                                next[idx] = {
                                  ...band,
                                  badge: { ...band.badge, [compEditLang]: e.target.value },
                                };
                                setEditingProduct({ ...editingProduct, composition: next });
                              }}
                              placeholder="Badge gravé (ex: BEURRE DE KARITÉ BRUT)"
                              className="w-full px-2.5 py-1.5 rounded-lg bg-black/25 border border-[var(--border-subtle)] text-xs"
                            />
                            <input
                              value={band.title[compEditLang]}
                              onChange={(e) => {
                                const next = [
                                  ...editingProduct.composition,
                                ] as Product['composition'];
                                next[idx] = {
                                  ...band,
                                  title: { ...band.title, [compEditLang]: e.target.value },
                                };
                                setEditingProduct({ ...editingProduct, composition: next });
                              }}
                              placeholder="Titre principal gravé (ex: NUTRITION 48H)"
                              className="w-full px-2.5 py-1.5 rounded-lg bg-black/25 border border-[var(--border-subtle)] text-xs font-bold"
                            />
                            <input
                              value={band.subtitle[compEditLang]}
                              onChange={(e) => {
                                const next = [
                                  ...editingProduct.composition,
                                ] as Product['composition'];
                                next[idx] = {
                                  ...band,
                                  subtitle: { ...band.subtitle, [compEditLang]: e.target.value },
                                };
                                setEditingProduct({ ...editingProduct, composition: next });
                              }}
                              placeholder="Sous-titre gravé sur le flacon (ex: Vitamines A, D, E & F)"
                              className="w-full px-2.5 py-1.5 rounded-lg bg-black/25 border border-[var(--border-subtle)] text-xs"
                            />
                            <textarea
                              rows={2}
                              value={band.description[compEditLang]}
                              onChange={(e) => {
                                const next = [
                                  ...editingProduct.composition,
                                ] as Product['composition'];
                                next[idx] = {
                                  ...band,
                                  description: {
                                    ...band.description,
                                    [compEditLang]: e.target.value,
                                  },
                                };
                                setEditingProduct({ ...editingProduct, composition: next });
                              }}
                              placeholder="Description détaillée (fiche latérale)"
                              className="w-full px-2.5 py-1.5 rounded-lg bg-black/25 border border-[var(--border-subtle)] text-xs"
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setEditingProduct(null)}
                        className="glass-pill px-5 py-2.5 rounded-full text-xs font-bold cursor-pointer"
                      >
                        {t.admin.cancel}
                      </button>
                      <button
                        type="submit"
                        className="btn-gold px-6 py-2.5 rounded-full text-xs flex items-center gap-2 cursor-pointer"
                      >
                        <Save className="w-4 h-4" />
                        <span>{t.admin.save}</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}

            {/* TAB 2: VIDEOS & OFFICIAL LAUNCH FILM STUDIO */}
            {tab === 'videos' && (
              <div className="space-y-8">
                {/* Section A: Official Brand Launch Film (16:9 + 9:16) */}
                <div className="glass-panel rounded-3xl p-5 sm:p-6 border border-[#d4af37]/35 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#d4af37]">
                        {language === 'fr' ? 'SECTION CINÉMA' : 'CINEMA SECTION'}
                      </div>
                      <h3 className="font-display text-lg sm:text-xl font-extrabold">
                        {language === 'fr'
                          ? 'Film Publicitaire Officiel (16:9 & 9:16)'
                          : 'Official Launch Film (16:9 & 9:16)'}
                      </h3>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                    {/* Live Preview */}
                    <div className="lg:col-span-5">
                      <div className="aspect-video rounded-2xl overflow-hidden bg-black border border-white/10">
                        <video
                          key={resolveVideoUrl(brandFilm.videoUrl)}
                          src={resolveVideoUrl(brandFilm.videoUrl)}
                          poster={brandFilm.posterUrl}
                          controls
                          playsInline
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-[11px] text-[var(--text-muted)] mt-2">
                        {language === 'fr'
                          ? 'Les vidéos chargées (MP4 / WebM / MOV) sont stockées localement dans votre navigateur et jouées immédiatement sur le site.'
                          : 'Uploaded videos (MP4 / WebM / MOV) are persisted locally in your browser and play immediately on the site.'}
                      </p>
                    </div>

                    {/* Upload & URL Controls */}
                    <div className="lg:col-span-7 space-y-4">
                      {/* 16:9 Film */}
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                          {language === 'fr'
                            ? 'Vidéo Principale 16:9 (MP4 / WebM)'
                            : 'Main 16:9 Video (MP4 / WebM)'}
                        </label>
                        <div className="flex flex-wrap items-center gap-2">
                          <label className="btn-gold px-4 py-2 rounded-xl text-xs inline-flex items-center gap-2 cursor-pointer shrink-0">
                            <Upload className="w-3.5 h-3.5" />
                            <span>
                              {uploadingVideo === 'videoUrl'
                                ? language === 'fr'
                                  ? 'Chargement...'
                                  : 'Uploading...'
                                : language === 'fr'
                                ? 'Charger une vidéo'
                                : 'Upload Video'}
                            </span>
                            <input
                              type="file"
                              accept="video/*"
                              onChange={(e) => void handleBrandFilmVideoUpload('videoUrl', e)}
                              className="hidden"
                            />
                          </label>
                          <input
                            type="text"
                            value={brandFilm.videoUrl}
                            onChange={(e) =>
                              updateBrandFilm({ ...brandFilm, videoUrl: e.target.value })
                            }
                            placeholder="./assets/videos/film-publicitaire-bantou.mp4"
                            className="flex-1 min-w-[200px] px-3 py-2 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-xs outline-none focus:border-[#d4af37]"
                          />
                        </div>
                      </div>

                      {/* 9:16 Vertical Film */}
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                          {language === 'fr'
                            ? 'Vidéo Verticale 9:16 (Reels / TikTok)'
                            : 'Vertical 9:16 Video (Reels / TikTok)'}
                        </label>
                        <div className="flex flex-wrap items-center gap-2">
                          <label className="glass-pill px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-2 hover:border-[#d4af37] cursor-pointer shrink-0">
                            <Upload className="w-3.5 h-3.5 text-[#d4af37]" />
                            <span>
                              {uploadingVideo === 'verticalVideoUrl'
                                ? language === 'fr'
                                  ? 'Chargement...'
                                  : 'Uploading...'
                                : language === 'fr'
                                ? 'Charger 9:16'
                                : 'Upload 9:16'}
                            </span>
                            <input
                              type="file"
                              accept="video/*"
                              onChange={(e) =>
                                void handleBrandFilmVideoUpload('verticalVideoUrl', e)
                              }
                              className="hidden"
                            />
                          </label>
                          <input
                            type="text"
                            value={brandFilm.verticalVideoUrl}
                            onChange={(e) =>
                              updateBrandFilm({ ...brandFilm, verticalVideoUrl: e.target.value })
                            }
                            placeholder="./assets/videos/film-publicitaire-bantou-vertical.mp4"
                            className="flex-1 min-w-[200px] px-3 py-2 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-xs outline-none focus:border-[#d4af37]"
                          />
                        </div>
                      </div>

                      {/* Poster + Duration */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="sm:col-span-2 space-y-1.5">
                          <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                            {language === 'fr' ? 'Image de couverture' : 'Poster Image'}
                          </label>
                          <div className="flex items-center gap-2">
                            <label className="glass-pill px-3 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 hover:border-[#d4af37] cursor-pointer shrink-0">
                              <Upload className="w-3.5 h-3.5 text-[#d4af37]" />
                              <span>{language === 'fr' ? 'Image' : 'Image'}</span>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={handleBrandFilmPosterUpload}
                                className="hidden"
                              />
                            </label>
                            <input
                              type="text"
                              value={brandFilm.posterUrl}
                              onChange={(e) =>
                                updateBrandFilm({ ...brandFilm, posterUrl: e.target.value })
                              }
                              className="flex-1 px-3 py-2 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-xs outline-none focus:border-[#d4af37]"
                            />
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                            {language === 'fr' ? 'Durée affichée' : 'Duration Label'}
                          </label>
                          <input
                            type="text"
                            value={brandFilm.durationLabel}
                            onChange={(e) =>
                              updateBrandFilm({ ...brandFilm, durationLabel: e.target.value })
                            }
                            placeholder="0:36"
                            className="w-full px-3 py-2 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-xs outline-none focus:border-[#d4af37]"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section B: Product Video Reels CRUD */}
                <div className="space-y-4">
                  {!editingReel ? (
                    <>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <h3 className="font-display text-lg font-extrabold">
                            {language === 'fr'
                              ? `Vidéos Produits (« Nos soins en mouvement » • ${reels.length})`
                              : `Product Reels ("Our rituals in motion" • ${reels.length})`}
                          </h3>
                          <p className="text-xs text-[var(--text-secondary)]">
                            {language === 'fr'
                              ? 'Chargez vos propres vidéos MP4/WebM ou remplacez celles existantes en un clic.'
                              : 'Upload your own MP4/WebM videos or replace existing reels in one click.'}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setIsNewReel(true);
                            setEditingReel(createBlankReel());
                          }}
                          className="btn-gold px-4 py-2.5 rounded-full text-xs flex items-center gap-2 cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                          <span>
                            {language === 'fr' ? 'Ajouter une vidéo' : 'Add Video Reel'}
                          </span>
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {reels.map((reel) => {
                          const linked = products.find((p) => p.id === reel.productId);
                          return (
                            <div
                              key={reel.id}
                              className="glass-panel rounded-2xl p-4 flex items-center gap-4"
                            >
                              <div className="w-20 h-24 rounded-xl overflow-hidden bg-black shrink-0 border border-white/10">
                                <video
                                  key={resolveVideoUrl(reel.videoUrl)}
                                  src={resolveVideoUrl(reel.videoUrl)}
                                  poster={reel.posterUrl}
                                  muted
                                  playsInline
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="text-[10px] font-bold uppercase tracking-wider text-[#d4af37]">
                                  {reel.badge[language]} • {linked?.shortName[language] || reel.productId}
                                </div>
                                <div className="font-display font-bold text-sm truncate">
                                  {reel.title[language]}
                                </div>
                                <p className="text-xs text-[var(--text-muted)] line-clamp-2 mt-0.5">
                                  {reel.caption[language]}
                                </p>
                              </div>
                              <div className="flex flex-col gap-1.5 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setIsNewReel(false);
                                    setEditingReel({ ...reel });
                                  }}
                                  className="w-9 h-9 rounded-full glass-pill flex items-center justify-center hover:border-[#d4af37] cursor-pointer"
                                  title={t.admin.edit}
                                >
                                  <Edit3 className="w-4 h-4" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    updateReels(reels.filter((r) => r.id !== reel.id));
                                    showToast(
                                      language === 'fr' ? 'Vidéo supprimée.' : 'Video deleted.'
                                    );
                                  }}
                                  className="w-9 h-9 rounded-full glass-pill flex items-center justify-center hover:border-red-400 hover:text-red-400 cursor-pointer"
                                  title={t.admin.delete}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </>
                  ) : (
                    <form
                      onSubmit={handleSaveReel}
                      className="glass-panel rounded-3xl p-5 sm:p-6 border border-[#d4af37]/35 space-y-5"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="font-display text-lg font-extrabold">
                          {isNewReel
                            ? language === 'fr'
                              ? 'Ajouter une nouvelle vidéo produit'
                              : 'Add New Product Video'
                            : `${language === 'fr' ? 'Modifier la vidéo' : 'Edit Video'} — ${editingReel.title[language]}`}
                        </h3>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingReel(null);
                            setIsNewReel(false);
                          }}
                          className="glass-pill px-4 py-2 rounded-full text-xs cursor-pointer"
                        >
                          {t.admin.cancel}
                        </button>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                        {/* Video Preview */}
                        <div className="lg:col-span-4">
                          <div className="aspect-[3/4] max-h-72 mx-auto rounded-2xl overflow-hidden bg-black border border-white/10">
                            <video
                              key={resolveVideoUrl(editingReel.videoUrl)}
                              src={resolveVideoUrl(editingReel.videoUrl)}
                              poster={editingReel.posterUrl}
                              controls
                              playsInline
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </div>

                        {/* Reel Form Fields */}
                        <div className="lg:col-span-8 space-y-4">
                          <div className="space-y-1.5">
                            <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                              {language === 'fr'
                                ? 'Fichier Vidéo (MP4 / WebM / MOV) ou URL'
                                : 'Video File (MP4 / WebM / MOV) or URL'}
                            </label>
                            <div className="flex flex-wrap items-center gap-2">
                              <label className="btn-gold px-4 py-2 rounded-xl text-xs inline-flex items-center gap-2 cursor-pointer shrink-0">
                                <Upload className="w-3.5 h-3.5" />
                                <span>
                                  {uploadingVideo === 'reel'
                                    ? language === 'fr'
                                      ? 'Chargement...'
                                      : 'Uploading...'
                                    : language === 'fr'
                                    ? 'Charger une vidéo'
                                    : 'Upload Video'}
                                </span>
                                <input
                                  type="file"
                                  accept="video/*"
                                  onChange={(e) => void handleReelVideoUpload(e)}
                                  className="hidden"
                                />
                              </label>
                              <input
                                type="text"
                                required
                                value={editingReel.videoUrl}
                                onChange={(e) =>
                                  setEditingReel({ ...editingReel, videoUrl: e.target.value })
                                }
                                className="flex-1 min-w-[200px] px-3 py-2 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-xs outline-none focus:border-[#d4af37]"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="space-y-1.5">
                              <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                                {language === 'fr' ? 'Produit associé' : 'Linked Product'}
                              </label>
                              <select
                                value={editingReel.productId}
                                onChange={(e) =>
                                  setEditingReel({ ...editingReel, productId: e.target.value })
                                }
                                className="w-full px-3 py-2.5 rounded-xl bg-[#1a130c] border border-[var(--border-subtle)] text-xs text-white outline-none focus:border-[#d4af37]"
                              >
                                {products.map((p) => (
                                  <option key={p.id} value={p.id}>
                                    {p.name[language]} ({p.volume})
                                  </option>
                                ))}
                              </select>
                            </div>

                            <div className="space-y-1.5">
                              <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                                {language === 'fr' ? 'Image miniature (Poster)' : 'Poster Thumbnail'}
                              </label>
                              <div className="flex items-center gap-2">
                                <label className="glass-pill px-3 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 hover:border-[#d4af37] cursor-pointer shrink-0">
                                  <Upload className="w-3.5 h-3.5 text-[#d4af37]" />
                                  <span>{language === 'fr' ? 'Image' : 'Image'}</span>
                                  <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleReelPosterUpload}
                                    className="hidden"
                                  />
                                </label>
                                <input
                                  type="text"
                                  value={editingReel.posterUrl}
                                  onChange={(e) =>
                                    setEditingReel({ ...editingReel, posterUrl: e.target.value })
                                  }
                                  className="flex-1 px-3 py-2 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-xs outline-none focus:border-[#d4af37]"
                                />
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <input
                              type="text"
                              required
                              placeholder="Titre (FR)"
                              value={editingReel.title.fr}
                              onChange={(e) =>
                                setEditingReel({
                                  ...editingReel,
                                  title: { ...editingReel.title, fr: e.target.value },
                                })
                              }
                              className="px-3 py-2.5 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-xs outline-none focus:border-[#d4af37]"
                            />
                            <input
                              type="text"
                              required
                              placeholder="Title (EN)"
                              value={editingReel.title.en}
                              onChange={(e) =>
                                setEditingReel({
                                  ...editingReel,
                                  title: { ...editingReel.title, en: e.target.value },
                                })
                              }
                              className="px-3 py-2.5 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-xs outline-none focus:border-[#d4af37]"
                            />
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <input
                              type="text"
                              placeholder="Badge (FR)"
                              value={editingReel.badge.fr}
                              onChange={(e) =>
                                setEditingReel({
                                  ...editingReel,
                                  badge: { ...editingReel.badge, fr: e.target.value },
                                })
                              }
                              className="px-3 py-2.5 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-xs outline-none focus:border-[#d4af37]"
                            />
                            <input
                              type="text"
                              placeholder="Badge (EN)"
                              value={editingReel.badge.en}
                              onChange={(e) =>
                                setEditingReel({
                                  ...editingReel,
                                  badge: { ...editingReel.badge, en: e.target.value },
                                })
                              }
                              className="px-3 py-2.5 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-xs outline-none focus:border-[#d4af37]"
                            />
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <textarea
                              rows={2}
                              placeholder="Légende (FR)"
                              value={editingReel.caption.fr}
                              onChange={(e) =>
                                setEditingReel({
                                  ...editingReel,
                                  caption: { ...editingReel.caption, fr: e.target.value },
                                })
                              }
                              className="px-3 py-2 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-xs outline-none focus:border-[#d4af37]"
                            />
                            <textarea
                              rows={2}
                              placeholder="Caption (EN)"
                              value={editingReel.caption.en}
                              onChange={(e) =>
                                setEditingReel({
                                  ...editingReel,
                                  caption: { ...editingReel.caption, en: e.target.value },
                                })
                              }
                              className="px-3 py-2 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-xs outline-none focus:border-[#d4af37]"
                            />
                          </div>

                          <div className="flex justify-end gap-2 pt-2">
                            <button
                              type="submit"
                              className="btn-gold px-6 py-2.5 rounded-full text-xs flex items-center gap-2 cursor-pointer"
                            >
                              <Save className="w-4 h-4" />
                              <span>{t.admin.save}</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            )}

            {/* TAB 3: PROMOTIONS & BLACK FRIDAY SCROLLING MARQUEE STUDIO */}
            {tab === 'promos' && (
              <div className="space-y-6 max-w-4xl">
                {/* 1-Click Campaign Presets */}
                <div>
                  <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#d4af37] mb-3">
                    Lancer une campagne promotionnelle en 1 clic
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <button
                      onClick={() => handleApplyPreset('blackFriday')}
                      className="p-4 rounded-2xl border border-[#f08b49]/50 bg-gradient-to-br from-[#4d180a] to-[#1d0804] text-left hover:scale-[1.02] transition cursor-pointer"
                    >
                      <div className="flex items-center gap-2 text-[#ffb37d] font-bold text-sm mb-1">
                        <Flame className="w-4 h-4" />
                        <span>BLACK FRIDAY (-30%)</span>
                      </div>
                      <p className="text-[11px] text-[#e8c6b2]">
                        Bandeau feu terracotta, code BLACK30 & -30% sur toute la boutique.
                      </p>
                    </button>

                    <button
                      onClick={() => handleApplyPreset('eclatStandard')}
                      className="p-4 rounded-2xl border border-[#d4af37]/50 bg-gradient-to-br from-[#2b1d0c] to-[#120b05] text-left hover:scale-[1.02] transition cursor-pointer"
                    >
                      <div className="font-bold text-sm text-[#f5d276] mb-1">
                        ✦ Édition Éclat (-15%)
                      </div>
                      <p className="text-[11px] text-[#d9c7aa]">
                        Bandeau Or & Obsidienne, code BANTOU15 & -15% global.
                      </p>
                    </button>

                    <button
                      onClick={() => handleApplyPreset('freeShipping')}
                      className="p-4 rounded-2xl border border-emerald-400/40 bg-gradient-to-br from-[#0e3528] to-[#061811] text-left hover:scale-[1.02] transition cursor-pointer"
                    >
                      <div className="font-bold text-sm text-emerald-300 mb-1">
                        ✨ Livraison Offerte
                      </div>
                      <p className="text-[11px] text-emerald-100/80">
                        Bandeau Émeraude Royal avec code FREESHIP.
                      </p>
                    </button>
                  </div>
                </div>

                {/* Live Marquee Configuration */}
                <div className="glass-panel rounded-3xl p-5 sm:p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-display font-bold text-base">
                        Afficher la bande défilante promotionnelle
                      </h4>
                      <p className="text-xs text-[var(--text-muted)]">
                        Apparaît en haut du site en temps réel avec compte à rebours et code promo.
                      </p>
                    </div>
                    <button
                      onClick={() =>
                        updatePromoBanner({ ...promoBanner, enabled: !promoBanner.enabled })
                      }
                      className={`px-4 py-2 rounded-full text-xs font-extrabold cursor-pointer transition ${
                        promoBanner.enabled
                          ? 'bg-emerald-500 text-black'
                          : 'bg-white/10 text-[var(--text-muted)]'
                      }`}
                    >
                      {promoBanner.enabled ? 'ACTIVÉ' : 'DÉSACTIVÉ'}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                    <div>
                      <label className="block text-[11px] font-bold uppercase text-[var(--text-muted)] mb-1">
                        Code Promo
                      </label>
                      <input
                        value={promoBanner.promoCode}
                        onChange={(e) =>
                          updatePromoBanner({
                            ...promoBanner,
                            promoCode: e.target.value.toUpperCase(),
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-sm font-mono uppercase"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase text-[var(--text-muted)] mb-1">
                        Remise Globale ({promoBanner.globalDiscountPercent}%)
                      </label>
                      <input
                        type="range"
                        min={0}
                        max={70}
                        step={5}
                        value={promoBanner.globalDiscountPercent}
                        onChange={(e) =>
                          updatePromoBanner({
                            ...promoBanner,
                            globalDiscountPercent: Number(e.target.value),
                          })
                        }
                        className="w-full mt-2 accent-[#d4af37]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase text-[var(--text-muted)] mb-1">
                        Thème du Bandeau
                      </label>
                      <select
                        value={promoBanner.theme}
                        onChange={(e) =>
                          updatePromoBanner({
                            ...promoBanner,
                            theme: e.target.value as PromoBannerConfig['theme'],
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-sm"
                      >
                        <option value="gold-obsidian">Or & Obsidienne</option>
                        <option value="terracotta-fire">Black Friday Terracotta Feu</option>
                        <option value="emerald-royal">Émeraude Royal</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[var(--text-muted)] mb-1">
                      Texte défilant (Français)
                    </label>
                    <input
                      value={promoBanner.text.fr}
                      onChange={(e) =>
                        updatePromoBanner({
                          ...promoBanner,
                          text: { ...promoBanner.text, fr: e.target.value },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[var(--text-muted)] mb-1">
                      Scrolling Marquee Text (English)
                    </label>
                    <input
                      value={promoBanner.text.en}
                      onChange={(e) =>
                        updatePromoBanner({
                          ...promoBanner,
                          text: { ...promoBanner.text, en: e.target.value },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase text-[var(--text-muted)] mb-1">
                        Fin du compte à rebours
                      </label>
                      <input
                        type="datetime-local"
                        value={promoBanner.countdownEnd.slice(0, 16)}
                        onChange={(e) =>
                          updatePromoBanner({ ...promoBanner, countdownEnd: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase text-[var(--text-muted)] mb-1">
                        Vitesse de défilement ({promoBanner.speedSeconds}s)
                      </label>
                      <input
                        type="range"
                        min={12}
                        max={45}
                        value={promoBanner.speedSeconds}
                        onChange={(e) =>
                          updatePromoBanner({
                            ...promoBanner,
                            speedSeconds: Number(e.target.value),
                          })
                        }
                        className="w-full mt-2 accent-[#d4af37]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: STORE SETTINGS (WHATSAPP, EMAIL, SOCIALS, ADMIN PIN) */}
            {tab === 'settings' && (
              <div className="max-w-3xl glass-panel rounded-3xl p-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[var(--text-muted)] mb-1">
                      Numéro WhatsApp Commandes
                    </label>
                    <input
                      value={settings.social.whatsappNumber}
                      onChange={(e) =>
                        updateSettings({
                          ...settings,
                          social: { ...settings.social, whatsappNumber: e.target.value },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[var(--text-muted)] mb-1">
                      E-mail de réception des commandes
                    </label>
                    <input
                      type="email"
                      value={settings.social.email}
                      onChange={(e) =>
                        updateSettings({
                          ...settings,
                          social: { ...settings.social, email: e.target.value },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[var(--text-muted)] mb-1">
                      URL TikTok
                    </label>
                    <input
                      value={settings.social.tiktok}
                      onChange={(e) =>
                        updateSettings({
                          ...settings,
                          social: { ...settings.social, tiktok: e.target.value },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[var(--text-muted)] mb-1">
                      URL Instagram
                    </label>
                    <input
                      value={settings.social.instagram}
                      onChange={(e) =>
                        updateSettings({
                          ...settings,
                          social: { ...settings.social, instagram: e.target.value },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[var(--text-muted)] mb-1">
                      URL YouTube
                    </label>
                    <input
                      value={settings.social.youtube}
                      onChange={(e) =>
                        updateSettings({
                          ...settings,
                          social: { ...settings.social, youtube: e.target.value },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[var(--text-muted)] mb-1">
                      URL LinkedIn
                    </label>
                    <input
                      value={settings.social.linkedin}
                      onChange={(e) =>
                        updateSettings({
                          ...settings,
                          social: { ...settings.social, linkedin: e.target.value },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[var(--text-muted)] mb-1">
                      URL Facebook
                    </label>
                    <input
                      value={settings.social.facebook}
                      onChange={(e) =>
                        updateSettings({
                          ...settings,
                          social: { ...settings.social, facebook: e.target.value },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[var(--text-muted)] mb-1">
                      Mot de passe Administrateur
                    </label>
                    <input
                      value={settings.adminPin}
                      onChange={(e) =>
                        updateSettings({ ...settings, adminPin: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-sm font-mono"
                    />
                  </div>
                </div>

                {/* Custom social networks added by the administrator (Snapchat, X, Threads, Pinterest…) */}
                <div className="rounded-2xl border border-[#d4af37]/40 bg-[#d4af37]/5 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="text-xs font-extrabold uppercase tracking-[0.15em] text-[#d4af37]">
                        Réseaux sociaux personnalisés
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)]">
                        Ajoutez vos autres réseaux : ils apparaissent dans « Réseaux Sociaux » du bas de
                        page et dans la fenêtre de commande. Laissez un champ URL ci-dessus vide pour masquer
                        ce réseau.
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updateSettings({
                          ...settings,
                          social: {
                            ...settings.social,
                            customLinks: [
                              ...(settings.social.customLinks ?? []),
                              { id: `soc-${Date.now()}`, name: '', url: '' },
                            ],
                          },
                        })
                      }
                      className="btn-gold inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Ajouter un réseau social
                    </button>
                  </div>

                  {(settings.social.customLinks ?? []).length === 0 && (
                    <div className="text-[11px] text-[var(--text-muted)] italic">
                      Aucun réseau personnalisé pour l’instant.
                    </div>
                  )}

                  {(settings.social.customLinks ?? []).map((link) => {
                    const updateLink = (patch: Partial<typeof link>) =>
                      updateSettings({
                        ...settings,
                        social: {
                          ...settings.social,
                          customLinks: (settings.social.customLinks ?? []).map((l) =>
                            l.id === link.id ? { ...l, ...patch } : l
                          ),
                        },
                      });
                    return (
                      <div
                        key={link.id}
                        className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_auto] gap-2 items-center"
                      >
                        <input
                          value={link.name}
                          placeholder="Nom (ex. Snapchat)"
                          onChange={(e) => updateLink({ name: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-sm"
                        />
                        <input
                          value={link.url}
                          placeholder="https://..."
                          onChange={(e) => updateLink({ url: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-black/25 border border-[var(--border-subtle)] text-sm"
                        />
                        <button
                          type="button"
                          title="Supprimer ce réseau"
                          onClick={() =>
                            updateSettings({
                              ...settings,
                              social: {
                                ...settings.social,
                                customLinks: (settings.social.customLinks ?? []).filter(
                                  (l) => l.id !== link.id
                                ),
                              },
                            })
                          }
                          className="glass-pill p-2.5 rounded-xl text-red-400 hover:border-red-400 cursor-pointer justify-self-start"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => showToast('Paramètres boutique enregistrés !')}
                    className="btn-gold px-6 py-2.5 rounded-full text-xs cursor-pointer"
                  >
                    {t.admin.save}
                  </button>
                </div>
              </div>
            )}

            {/* TAB 4: ORDERS LOG & REVIEWS MODERATION */}
            {tab === 'orders' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h4 className="font-display font-bold text-base text-[#d4af37]">
                    Historique Commandes ({orders.length})
                  </h4>
                  {orders.length === 0 ? (
                    <div className="glass-panel rounded-2xl p-6 text-sm text-[var(--text-muted)]">
                      Les commandes déclenchées via WhatsApp, E-mail ou Réseaux Sociaux apparaîtront automatiquement ici.
                    </div>
                  ) : (
                    orders.map((o) => (
                      <div key={o.id} className="glass-panel rounded-2xl p-4 space-y-1.5 text-xs">
                        <div className="flex justify-between font-bold">
                          <span>
                            {o.id} • {o.customerName}
                          </span>
                          <span className="uppercase px-2 py-0.5 rounded-full bg-[#d4af37]/20 text-[#d4af37]">
                            {o.channel}
                          </span>
                        </div>
                        <div className="text-[var(--text-muted)]">
                          {o.city} • {o.customerPhone}
                        </div>
                        <div className="pt-1 text-[var(--text-secondary)]">
                          {o.items.map((it) => `${it.quantity}x ${it.name}`).join(', ')}
                        </div>
                        <div className="font-display font-extrabold text-sm text-[#d4af37]">
                          {formatPrice(o.totalXaf)}
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className="space-y-3">
                  <h4 className="font-display font-bold text-base text-[#d4af37]">
                    Modération des Avis Clients ({reviews.length})
                  </h4>
                  {reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="glass-panel rounded-2xl p-4 flex items-start justify-between gap-3 text-xs"
                    >
                      <div>
                        <div className="font-bold">
                          {rev.author} ({rev.city}) • ★ {rev.rating}/5
                        </div>
                        <p className="text-[var(--text-secondary)] mt-1">{rev.comment}</p>
                      </div>
                      <button
                        onClick={() => deleteReview(rev.id)}
                        className="text-red-400 hover:bg-red-500/15 p-1.5 rounded-lg cursor-pointer"
                        title="Supprimer cet avis"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
