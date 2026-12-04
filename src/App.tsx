import React, { useCallback, useState } from 'react';
import { StoreProvider } from './context/StoreContext';
import { Preloader } from './components/Preloader';
import { PromoMarquee } from './components/PromoMarquee';
import { Navbar } from './components/Navbar';
import { BantouShelfCanvas } from './three/BantouShelfCanvas';
import { ManifestoSection } from './components/ManifestoSection';
import { BrandFilmSection } from './components/BrandFilmSection';
import { ScrollVideoReels } from './components/ScrollVideoReels';
import { BoutiqueShelvesGrid } from './components/BoutiqueShelvesGrid';
import { ReviewsSection } from './components/ReviewsSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { OrderModal } from './components/OrderModal';
import { AdminDashboard } from './components/AdminDashboard';
import { ParticleCursor } from './components/ParticleCursor';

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

        {/* 3. Official French Luxury Cinema Launch Film */}
        <BrandFilmSection />

        {/* 4. Scroll-Triggered Auto-Play Featured Short Videos */}
        <ScrollVideoReels onInspectProduct={handleInspectProduct} />

        {/* 4. Multi-Shelf Carved Afro Boutique Catalog */}
        <BoutiqueShelvesGrid onInspectProduct={handleInspectProduct} />

        {/* 5. Verified Customer Reviews & Interactive Comment Form */}
        <ReviewsSection />

        {/* 6. Clean Interactive FAQ Accordion */}
        <FaqSection />
      </main>

      <Footer />

      {/* Overlays: Multichannel Checkout & Full Admin Studio */}
      <OrderModal />
      <AdminDashboard />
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
