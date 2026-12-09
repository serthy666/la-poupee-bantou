import React, { Suspense, lazy, useCallback, useState } from 'react';
import { StoreProvider } from './context/StoreContext';
import { Preloader } from './components/Preloader';
import { PromoMarquee } from './components/PromoMarquee';
import { Navbar } from './components/Navbar';
import { BantouShelfCanvas } from './three/BantouShelfCanvas';
import { ManifestoSection } from './components/ManifestoSection';
import { BrandFilmSection } from './components/BrandFilmSection';
import { BoutiqueShelvesGrid } from './components/BoutiqueShelvesGrid';
import { ReviewsSection } from './components/ReviewsSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { ParticleCursor } from './components/ParticleCursor';

const OrderModal = lazy(() =>
  import('./components/OrderModal').then((m) => ({ default: m.OrderModal }))
);
const AdminDashboard = lazy(() =>
  import('./components/AdminDashboard').then((m) => ({ default: m.AdminDashboard }))
);
const InstallAppModal = lazy(() =>
  import('./components/InstallAppModal').then((m) => ({ default: m.InstallAppModal }))
);

const BoutiqueExperience: React.FC = () => {
  const [inspectProductId, setInspectProductId] = useState<string | null>(null);

  const handleInspectProduct = useCallback((productId: string) => {
    setInspectProductId(productId);
    const stageEl = document.getElementById('boutique-3d');
    if (stageEl) {
      stageEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleClearInspect = useCallback(() => {
    setInspectProductId(null);
  }, []);

  return (
    <div className="min-h-screen relative selection:bg-[#d4af37] selection:text-[#140c04]">
      <Preloader />
      <ParticleCursor />
      <PromoMarquee />
      <Navbar />

      <main>
        {/* 1. Full-Screen 3D Rotating Afro Boutique Shelves + Penumbra Composition Spotlight */}
        <BantouShelfCanvas
          externalInspectProductId={inspectProductId}
          onClearExternalInspect={handleClearInspect}
        />

        {/* 2. Brand Manifesto & Night Boutique Showcase */}
        <ManifestoSection />

        {/* 3. Official French Luxury Cinema Launch Film (Play on Demand) */}
        <BrandFilmSection />

        {/* 4. Multi-Shelf Carved Afro Boutique Catalog */}
        <BoutiqueShelvesGrid onInspectProduct={handleInspectProduct} />

        {/* 5. Verified Customer Reviews & Interactive Comment Form */}
        <ReviewsSection />

        {/* 6. Clean Interactive FAQ Accordion */}
        <FaqSection />
      </main>

      <Footer />

      {/* Overlays: Multichannel Checkout, App Installer & Full Admin Studio (Lazy-loaded for instant initial page load) */}
      <Suspense fallback={null}>
        <OrderModal />
        <InstallAppModal />
        <AdminDashboard />
      </Suspense>
    </div>
  );
};

export function App() {
  return (
    <StoreProvider>
      <BoutiqueExperience />
    </StoreProvider>
  );
}

export default App;
