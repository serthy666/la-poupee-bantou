import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_FAQ,
  DEFAULT_PRODUCTS,
  DEFAULT_PROMO_BANNER,
  DEFAULT_REVIEWS,
  DEFAULT_SETTINGS,
  DEFAULT_VIDEO_REELS,
} from '../data/defaultData';
import type {
  BrandFilmConfig,
  CartItem,
  FaqItem,
  Language,
  OrderRecord,
  Product,
  PromoBannerConfig,
  ReviewItem,
  StoreSettings,
  ThemeMode,
  VideoReel,
} from '../types';
import { soundEngine } from '../audio/soundEngine';
import {
  clearAllVideoBlobs,
  loadVideoBlobUrl,
  saveVideoBlob,
} from '../utils/videoStorage';

const DEFAULT_BRAND_FILM: BrandFilmConfig = {
  videoUrl: './assets/videos/film-publicitaire-bantou.mp4',
  verticalVideoUrl: './assets/videos/film-publicitaire-bantou-vertical.mp4',
  posterUrl: './assets/images/brand-film-poster.webp',
  durationLabel: '0:28',
};

const STORAGE_KEYS = {
  products: 'lpb_products_v3',
  promo: 'lpb_promo_v3',
  settings: 'lpb_settings_v1',
  reviews: 'lpb_reviews_v2',
  orders: 'lpb_orders_v1',
  reels: 'lpb_reels_v1',
  brandFilm: 'lpb_brand_film_v2',
  theme: 'lpb_theme_v3',
  lang: 'lpb_lang_v1',
  cart: 'lpb_cart_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

interface StoreContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  soundOn: boolean;
  toggleSound: () => void;

  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;

  promoBanner: PromoBannerConfig;
  updatePromoBanner: (config: PromoBannerConfig) => void;

  settings: StoreSettings;
  updateSettings: (settings: StoreSettings) => void;

  reviews: ReviewItem[];
  addReview: (review: Omit<ReviewItem, 'id' | 'date' | 'verified'>) => void;
  deleteReview: (id: string) => void;

  faq: FaqItem[];
  reels: VideoReel[];
  updateReels: (reels: VideoReel[]) => void;

  brandFilm: BrandFilmConfig;
  updateBrandFilm: (film: BrandFilmConfig) => void;
  uploadVideoFile: (file: File) => Promise<string>;
  resolveVideoUrl: (url: string) => string;
  uploadMediaFile: (file: File) => Promise<string>;
  resolveMediaUrl: (url?: string) => string;

  cart: CartItem[];
  cartCount: number;
  addToCart: (productId: string, qty?: number) => void;
  updateCartQty: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;

  orders: OrderRecord[];
  logOrder: (order: Omit<OrderRecord, 'id' | 'date'>) => void;

  getEffectivePrice: (product: Product) => {
    original: number;
    final: number;
    discountPercent: number;
  };
  formatPrice: (amountXaf: number) => string;

  isOrderModalOpen: boolean;
  openOrderModal: (preselectProductId?: string) => void;
  closeOrderModal: () => void;

  isAdminOpen: boolean;
  openAdmin: () => void;
  closeAdmin: () => void;

  isInstallModalOpen: boolean;
  openInstallModal: () => void;
  closeInstallModal: () => void;
  isAppInstalled: boolean;
  canTriggerNativeInstall: boolean;
  triggerNativeInstall: () => Promise<'accepted' | 'dismissed' | 'unavailable'>;

  resetAllData: () => void;
  exportBackupJson: () => string;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() =>
    readStorage<Language>(STORAGE_KEYS.lang, 'fr')
  );
  const [theme, setThemeState] = useState<ThemeMode>(() =>
    readStorage<ThemeMode>(STORAGE_KEYS.theme, 'light')
  );
  const [soundOn, setSoundOn] = useState(false);

  const [products, setProducts] = useState<Product[]>(() =>
    readStorage<Product[]>(STORAGE_KEYS.products, DEFAULT_PRODUCTS)
  );
  const [promoBanner, setPromoBanner] = useState<PromoBannerConfig>(() =>
    readStorage<PromoBannerConfig>(STORAGE_KEYS.promo, DEFAULT_PROMO_BANNER)
  );
  const [settings, setSettings] = useState<StoreSettings>(() => {
    const stored = readStorage<StoreSettings>(STORAGE_KEYS.settings, DEFAULT_SETTINGS);
    if (stored.adminPin === 'bantou2026') {
      return { ...stored, adminPin: DEFAULT_SETTINGS.adminPin };
    }
    return stored;
  });
  const [reviews, setReviews] = useState<ReviewItem[]>(() =>
    readStorage<ReviewItem[]>(STORAGE_KEYS.reviews, DEFAULT_REVIEWS)
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readStorage<OrderRecord[]>(STORAGE_KEYS.orders, [])
  );
  const [reels, setReels] = useState<VideoReel[]>(() =>
    readStorage<VideoReel[]>(STORAGE_KEYS.reels, DEFAULT_VIDEO_REELS)
  );
  const [brandFilm, setBrandFilm] = useState<BrandFilmConfig>(() =>
    readStorage<BrandFilmConfig>(STORAGE_KEYS.brandFilm, DEFAULT_BRAND_FILM)
  );
  const [resolvedMediaMap, setResolvedMediaMap] = useState<Record<string, string>>({});
  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(STORAGE_KEYS.cart, [])
  );

  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isInstallModalOpen, setIsInstallModalOpen] = useState(false);
  const [deferredInstallPrompt, setDeferredInstallPrompt] = useState<{
    prompt: () => Promise<void>;
    userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
  } | null>(null);
  const [isAppInstalled, setIsAppInstalled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const navStandalone = (window.navigator as { standalone?: boolean }).standalone === true;
    const matchStandalone = window.matchMedia?.('(display-mode: standalone)').matches ?? false;
    return navStandalone || matchStandalone;
  });

  // Capture Android/Chromium native beforeinstallprompt & standalone status changes
  useEffect(() => {
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredInstallPrompt(
        e as unknown as {
          prompt: () => Promise<void>;
          userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
        }
      );
    };
    const onInstalled = () => {
      setIsAppInstalled(true);
      setDeferredInstallPrompt(null);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const triggerNativeInstall = async (): Promise<'accepted' | 'dismissed' | 'unavailable'> => {
    if (!deferredInstallPrompt) return 'unavailable';
    try {
      await deferredInstallPrompt.prompt();
      const choice = await deferredInstallPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        setIsAppInstalled(true);
        setDeferredInstallPrompt(null);
      }
      return choice.outcome;
    } catch {
      return 'unavailable';
    }
  };

  // Sync theme to <html> element
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
    }
    localStorage.setItem(STORAGE_KEYS.theme, JSON.stringify(theme));
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem(STORAGE_KEYS.lang, JSON.stringify(language));
  }, [language]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.promo, JSON.stringify(promoBanner));
  }, [promoBanner]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.reels, JSON.stringify(reels));
  }, [reels]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.brandFilm, JSON.stringify(brandFilm));
  }, [brandFilm]);

  // Hydrate any IndexedDB media refs (idb://...) on products, reels & brand film automatically
  useEffect(() => {
    const refs = new Set<string>();
    products.forEach((p) => {
      if (p.image?.startsWith('idb://')) refs.add(p.image);
      if (p.hoverMedia?.startsWith('idb://')) refs.add(p.hoverMedia);
    });
    reels.forEach((r) => {
      if (r.videoUrl.startsWith('idb://')) refs.add(r.videoUrl);
    });
    if (brandFilm.videoUrl.startsWith('idb://')) refs.add(brandFilm.videoUrl);
    if (brandFilm.verticalVideoUrl.startsWith('idb://')) refs.add(brandFilm.verticalVideoUrl);

    if (refs.size === 0) return;
    let alive = true;
    void Promise.all(
      Array.from(refs).map(async (ref) => {
        const resolved = await loadVideoBlobUrl(ref);
        return [ref, resolved] as const;
      })
    ).then((pairs) => {
      if (!alive) return;
      setResolvedMediaMap((prev) => {
        const next = { ...prev };
        pairs.forEach(([ref, url]) => {
          if (url) next[ref] = url;
        });
        return next;
      });
    });
    return () => {
      alive = false;
    };
  }, [products, reels, brandFilm]);

  const uploadVideoFile = async (file: File): Promise<string> => {
    const { ref, objectUrl } = await saveVideoBlob(file);
    setResolvedMediaMap((prev) => ({ ...prev, [ref]: objectUrl }));
    return ref;
  };

  const resolveVideoUrl = (url = ''): string => {
    if (!url) return '';
    if (url.startsWith('idb://')) {
      return resolvedMediaMap[url] || '';
    }
    return url;
  };

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);

  // Support #admin URL hash shortcut
  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === '#admin') {
        setIsAdminOpen(true);
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    soundEngine.playChime(lang === 'fr' ? 1 : 3);
  };

  const toggleTheme = () => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
    soundEngine.playChime(2);
  };

  const toggleSound = () => {
    const next = soundEngine.toggle();
    setSoundOn(next);
  };

  const addProduct = (product: Product) => {
    setProducts((prev) => [product, ...prev]);
  };

  const updateProduct = (updated: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setCart((prev) => prev.filter((c) => c.productId !== id));
  };

  const addReview = (review: Omit<ReviewItem, 'id' | 'date' | 'verified'>) => {
    const item: ReviewItem = {
      ...review,
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      verified: true,
    };
    setReviews((prev) => [item, ...prev]);
  };

  const deleteReview = (id: string) => {
    setReviews((prev) => prev.filter((r) => r.id !== id));
  };

  const addToCart = (productId: string, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === productId);
      if (existing) {
        return prev.map((i) =>
          i.productId === productId ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [...prev, { productId, quantity: qty }];
    });
    soundEngine.playChime(4);
  };

  const updateCartQty = (productId: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.productId === productId ? { ...i, quantity: qty } : i))
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((i) => i.productId !== productId));
  };

  const clearCart = () => setCart([]);

  const logOrder = (order: Omit<OrderRecord, 'id' | 'date'>) => {
    const record: OrderRecord = {
      ...order,
      id: `CMD-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toISOString(),
    };
    setOrders((prev) => [record, ...prev]);
  };

  const getEffectivePrice = (product: Product) => {
    const globalDisc = promoBanner.enabled ? promoBanner.globalDiscountPercent : 0;
    const discountPercent = Math.max(product.discountPercent || 0, globalDisc || 0);
    const final = Math.round((product.priceXaf * (100 - discountPercent)) / 100 / 50) * 50;
    return {
      original: product.priceXaf,
      final,
      discountPercent,
    };
  };

  const formatPrice = (amountXaf: number) => {
    const formatted = amountXaf.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return `${formatted} ${settings.currencySymbol}`;
  };

  const openOrderModal = (preselectProductId?: string) => {
    if (preselectProductId) {
      setCart((prev) => {
        const exists = prev.find((i) => i.productId === preselectProductId);
        if (exists) return prev;
        return [...prev, { productId: preselectProductId, quantity: 1 }];
      });
    }
    setIsOrderModalOpen(true);
    soundEngine.playChime(3);
  };

  const closeOrderModal = () => setIsOrderModalOpen(false);

  const openAdmin = () => setIsAdminOpen(true);
  const closeAdmin = () => {
    setIsAdminOpen(false);
    if (window.location.hash === '#admin') {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  const resetAllData = () => {
    setProducts(DEFAULT_PRODUCTS);
    setPromoBanner(DEFAULT_PROMO_BANNER);
    setSettings(DEFAULT_SETTINGS);
    setReviews(DEFAULT_REVIEWS);
    setReels(DEFAULT_VIDEO_REELS);
    setBrandFilm(DEFAULT_BRAND_FILM);
    setResolvedMediaMap({});
    void clearAllVideoBlobs();
  };

  const exportBackupJson = () => {
    return JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        brand: settings.brandName,
        products,
        promoBanner,
        settings,
        reviews,
        orders,
        reels,
        brandFilm,
      },
      null,
      2
    );
  };

  const cartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const value: StoreContextValue = {
    language,
    setLanguage,
    theme,
    toggleTheme,
    soundOn,
    toggleSound,
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    promoBanner,
    updatePromoBanner: setPromoBanner,
    settings,
    updateSettings: setSettings,
    reviews,
    addReview,
    deleteReview,
    faq: DEFAULT_FAQ,
    reels,
    updateReels: setReels,
    brandFilm,
    updateBrandFilm: setBrandFilm,
    uploadVideoFile,
    resolveVideoUrl,
    uploadMediaFile: uploadVideoFile,
    resolveMediaUrl: resolveVideoUrl,
    cart,
    cartCount,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    orders,
    logOrder,
    getEffectivePrice,
    formatPrice,
    isOrderModalOpen,
    openOrderModal,
    closeOrderModal,
    isAdminOpen,
    openAdmin,
    closeAdmin,
    isInstallModalOpen,
    openInstallModal: () => setIsInstallModalOpen(true),
    closeInstallModal: () => setIsInstallModalOpen(false),
    isAppInstalled,
    canTriggerNativeInstall: Boolean(deferredInstallPrompt),
    triggerNativeInstall,
    resetAllData,
    exportBackupJson,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
