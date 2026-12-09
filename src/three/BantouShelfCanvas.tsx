import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Download,
  Droplets,
  Eye,
  Leaf,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Layers,
} from 'lucide-react';
import { BOUTIQUE_SHELVES } from '../data/defaultData';
import { useStore } from '../context/StoreContext';
import { getTranslations } from '../i18n/translations';
import type { BoutiqueShelf, CompositionIcon, Product } from '../types';
import {
  createAfroWoodShelfTextures,
  preloadBrandLogos,
} from './textures';
import {
  buildProductVesselMesh,
  type ProductMeshEntry,
} from './productMeshes';
import { soundEngine } from '../audio/soundEngine';
import { ShareButton } from '../components/ShareButton';

interface BantouShelfCanvasProps {
  externalInspectProductId: string | null;
  onClearExternalInspect: () => void;
}

const COMP_ICONS: Record<CompositionIcon, React.FC<{ className?: string }>> = {
  leaf: Leaf,
  droplet: Droplets,
  sparkles: Sparkles,
  shield: ShieldCheck,
};

export const BantouShelfCanvas: React.FC<BantouShelfCanvasProps> = ({
  externalInspectProductId,
  onClearExternalInspect,
}) => {
  const {
    products,
    language,
    theme,
    getEffectivePrice,
    formatPrice,
    openOrderModal,
    addToCart,
    openInstallModal,
    isAppInstalled,
  } = useStore();
  const t = getTranslations(language);

  const [activeShelfId, setActiveShelfId] = useState<BoutiqueShelf['id']>('shelf-signature');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [inspectMode, setInspectMode] = useState<'shelf' | 'overview' | 'composition'>('shelf');
  const [activeBandIdx, setActiveBandIdx] = useState<number>(0);
  const [logosReady, setLogosReady] = useState(false);

  // Filter products assigned to current 3D rotating shelf
  const shelfProducts: Product[] = useMemo(() => {
    if (activeShelfId === 'shelf-signature') return products;
    const filtered = products.filter((p) => p.shelfId === activeShelfId);
    return filtered.length > 0 ? filtered : products;
  }, [products, activeShelfId]);

  const activeShelf = useMemo(
    () => BOUTIQUE_SHELVES.find((s) => s.id === activeShelfId) || BOUTIQUE_SHELVES[0],
    [activeShelfId]
  );

  const safeIndex = Math.min(selectedIndex, Math.max(0, shelfProducts.length - 1));
  const activeProduct = shelfProducts[safeIndex] || products[0];

  // Refs for Three.js loop
  const sectionRef = useRef<HTMLElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const isStageVisibleRef = useRef(true);
  const targetIndexRef = useRef(0);
  const currentIndexRef = useRef(0);
  const inspectModeRef = useRef<'shelf' | 'overview' | 'composition'>('shelf');
  const activeBandRef = useRef(0);
  const themeRef = useRef(theme);
  const langRef = useRef(language);
  const entriesRef = useRef<ProductMeshEntry[]>([]);
  const dragStateRef = useRef({
    dragging: false,
    startX: 0,
    startTarget: 0,
    moved: false,
  });
  const mouseTiltRef = useRef({ x: 0, y: 0 });
  const lastAudioIndexRef = useRef(0);

  // Sync refs cleanly
  useEffect(() => {
    targetIndexRef.current = safeIndex;
  }, [safeIndex]);

  useEffect(() => {
    inspectModeRef.current = inspectMode;
  }, [inspectMode]);

  useEffect(() => {
    activeBandRef.current = activeBandIdx;
    // Update the glowing composition emissive mask on the active 3D vessel!
    entriesRef.current.forEach((entry, idx) => {
      if (inspectMode === 'composition' && idx === safeIndex) {
        entry.labelBundle.redrawEmissive(activeBandIdx, language);
      } else {
        entry.labelBundle.redrawEmissive(null, language);
      }
    });
  }, [activeBandIdx, inspectMode, safeIndex, language]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    langRef.current = language;
    // Zero-rebuild instant in-place 3D texture re-rendering on FR/EN switch!
    entriesRef.current.forEach((entry, idx) => {
      entry.labelBundle.redrawColor(language);
      if (inspectModeRef.current === 'composition' && idx === safeIndex) {
        entry.labelBundle.redrawEmissive(activeBandRef.current, language);
      }
    });
  }, [language, safeIndex]);

  // GPU-saving IntersectionObserver: pause WebGL rendering when scrolled completely off-screen!
  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec) return;
    const obs = new IntersectionObserver(
      (entries) => {
        isStageVisibleRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    obs.observe(sec);
    return () => obs.disconnect();
  }, []);

  // Preload transparent brand logos once before building 3D bottle textures
  useEffect(() => {
    let alive = true;
    void preloadBrandLogos().then(() => {
      if (alive) setLogosReady(true);
    });
    return () => {
      alive = false;
    };
  }, []);

  // Respond when user clicks "Inspect 3D" from product cards or video reels below
  useEffect(() => {
    if (!externalInspectProductId) return;
    setActiveShelfId('shelf-signature');
    const idx = products.findIndex((p) => p.id === externalInspectProductId);
    if (idx >= 0) {
      setSelectedIndex(idx);
      targetIndexRef.current = idx;
      setInspectMode('composition');
      setActiveBandIdx(0);
      soundEngine.playSpotlightWhoosh('in');
    }
    onClearExternalInspect();
  }, [externalInspectProductId, products, onClearExternalInspect]);

  // Switch shelf cleanly
  const handleShelfChange = (shelfId: BoutiqueShelf['id']) => {
    if (shelfId === activeShelfId) return;
    setInspectMode('shelf');
    setActiveShelfId(shelfId);
    setSelectedIndex(0);
    targetIndexRef.current = 0;
    currentIndexRef.current = 0;
    soundEngine.playChime(2);
  };

  // Navigate left/right on rotating 3D shelf
  const stepShelf = (delta: number) => {
    if (shelfProducts.length <= 1) return;
    const next = (safeIndex + delta + shelfProducts.length) % shelfProducts.length;
    setSelectedIndex(next);
    targetIndexRef.current = next;
    soundEngine.playShelfTick();
  };

  // Toggle Product Inspection / Penumbra Composition Mode
  const enterOverview = () => {
    setInspectMode('overview');
    soundEngine.playSpotlightWhoosh('in');
  };

  const enterComposition = (bandIndex = 0) => {
    setInspectMode('composition');
    setActiveBandIdx(bandIndex);
    soundEngine.playSpotlightWhoosh('in');
    setTimeout(() => soundEngine.playChime(bandIndex), 140);
  };

  const stepCompositionBand = (delta: number) => {
    const bandCount = Math.max(1, activeProduct?.composition.length ?? 4);
    const next = (activeBandIdx + delta + bandCount) % bandCount;
    if (inspectMode !== 'composition') {
      enterComposition(next);
      return;
    }
    setActiveBandIdx(next);
    soundEngine.playChime(next);
  };

  const exitInspect = () => {
    setInspectMode('shelf');
    soundEngine.playSpotlightWhoosh('out');
  };

  // Keyboard navigation (ignore interactive controls so Enter on navbar/buttons never hijacks stage!)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.tagName === 'BUTTON' ||
          target.tagName === 'A' ||
          target.closest('button, a, input, textarea, select'))
      ) {
        return;
      }
      if (inspectModeRef.current === 'shelf') {
        if (e.key === 'ArrowRight') stepShelf(1);
        if (e.key === 'ArrowLeft') stepShelf(-1);
        if (e.key === 'Enter') enterComposition(0);
      } else {
        if (e.key === 'Escape') exitInspect();
        if (inspectModeRef.current === 'composition') {
          if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
            stepCompositionBand(1);
          }
          if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
            stepCompositionBand(-1);
          }
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  // Main Three.js WebGL Engine Effect
  useEffect(() => {
    if (!logosReady) return;
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 720;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 80);
    camera.position.set(0, 2.35, 9.4);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Subtle Studio HDRI environment reflections for metallic gold foil, frosted plastics & glass serum
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.88;
    pmremGenerator.dispose();

    // Studio & Penumbra Lighting Rig
    const ambientLight = new THREE.AmbientLight('#fff3e0', 0.9);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight('#fff0d2', '#3a2312', 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.SpotLight('#ffe8b6', 52, 32, Math.PI * 0.34, 0.55, 1.3);
    keyLight.position.set(0.5, 9.2, 6.2);
    keyLight.target.position.set(0, 1.2, 1.2);
    scene.add(keyLight);
    scene.add(keyLight.target);

    const rimLeft = new THREE.PointLight('#d4af37', 24, 18, 1.5);
    rimLeft.position.set(-5.2, 3.6, 2.8);
    scene.add(rimLeft);

    const rimRight = new THREE.PointLight('#c86d44', 18, 18, 1.5);
    rimRight.position.set(5.2, 3.2, 2.4);
    scene.add(rimRight);

    // Dedicated Penumbra Composition Spotlight — beams warmly onto the back label rim in dark penumbra
    const penumbraSpot = new THREE.SpotLight('#ffdf8a', 0, 16, Math.PI * 0.22, 0.78, 1.4);
    penumbraSpot.position.set(0, 3.4, 5.2);
    penumbraSpot.target.position.set(0, 1.3, 1.4);
    scene.add(penumbraSpot);
    scene.add(penumbraSpot.target);

    // --- 3D CARVED AFRO WOODEN ROTATING BOUTIQUE SHELF RING ---
    const shelfGroup = new THREE.Group();
    scene.add(shelfGroup);

    const woodTex = createAfroWoodShelfTextures(activeShelf.woodTone);

    const RING_RADIUS = 4.65;
    // Main curved rotating Afro wooden shelf rim (carved Kuba geometric exterior!)
    const outerRimGeo = new THREE.CylinderGeometry(
      RING_RADIUS + 0.72,
      RING_RADIUS + 0.66,
      0.46,
      96,
      1,
      true
    );
    const outerRimMat = new THREE.MeshStandardMaterial({
      map: woodTex.map,
      bumpMap: woodTex.bumpMap,
      bumpScale: 0.04,
      emissive: new THREE.Color('#d4af37'),
      emissiveMap: woodTex.emissiveMap,
      emissiveIntensity: 0.48,
      roughness: 0.44,
      metalness: 0.28,
    });
    const outerRim = new THREE.Mesh(outerRimGeo, outerRimMat);
    outerRim.position.y = -0.24;
    shelfGroup.add(outerRim);

    // Top flat carved wooden plank ring where all products rest!
    const topPlankGeo = new THREE.RingGeometry(RING_RADIUS - 0.85, RING_RADIUS + 0.72, 96);
    const topPlankMat = new THREE.MeshStandardMaterial({
      color:
        activeShelf.woodTone === 'ebony'
          ? '#241a14'
          : activeShelf.woodTone === 'mahogany'
          ? '#592c1c'
          : '#5a3820',
      roughness: 0.36,
      metalness: 0.16,
    });
    const topPlank = new THREE.Mesh(topPlankGeo, topPlankMat);
    topPlank.rotation.x = -Math.PI / 2;
    topPlank.position.y = -0.01;
    shelfGroup.add(topPlank);

    // Golden inlaid trim rings along top & bottom edges of the rotating Afro shelf
    const goldTrimMat = new THREE.MeshStandardMaterial({
      color: '#e5bc53',
      metalness: 0.94,
      roughness: 0.18,
      emissive: '#8f6415',
      emissiveIntensity: 0.35,
    });
    const trimTopGeo = new THREE.TorusGeometry(RING_RADIUS + 0.72, 0.026, 16, 128);
    const trimTop = new THREE.Mesh(trimTopGeo, goldTrimMat);
    trimTop.rotation.x = Math.PI / 2;
    trimTop.position.y = -0.01;
    shelfGroup.add(trimTop);

    const trimBotGeo = new THREE.TorusGeometry(RING_RADIUS + 0.66, 0.022, 16, 128);
    const trimBot = new THREE.Mesh(trimBotGeo, goldTrimMat);
    trimBot.rotation.x = Math.PI / 2;
    trimBot.position.y = -0.46;
    shelfGroup.add(trimBot);

    // Subtle secondary upper/lower background boutique shelves for architectural depth (like a real Afro luxury store!)
    const bgShelfGeo = new THREE.CylinderGeometry(RING_RADIUS + 2.4, RING_RADIUS + 2.4, 0.24, 72, 1, true);
    const bgShelfMat = new THREE.MeshStandardMaterial({
      map: woodTex.map,
      roughness: 0.65,
      metalness: 0.15,
      transparent: true,
      opacity: 0.28,
      side: THREE.DoubleSide,
    });
    const upperBgShelf = new THREE.Mesh(bgShelfGeo, bgShelfMat);
    upperBgShelf.position.set(0, 3.85, -1.6);
    scene.add(upperBgShelf);

    // --- CENTER CARVED AFRO CIRCULAR GLOWING PEDESTAL (Inspired by Image 15 & CIAO Energy!) ---
    const pedestalGroup = new THREE.Group();
    pedestalGroup.position.set(0, -0.02, RING_RADIUS);
    scene.add(pedestalGroup);

    const pedGeo = new THREE.CylinderGeometry(1.18, 1.32, 0.18, 64);
    const pedMat = new THREE.MeshStandardMaterial({
      map: woodTex.map,
      bumpMap: woodTex.bumpMap,
      bumpScale: 0.03,
      roughness: 0.32,
      metalness: 0.45,
      emissive: '#d4af37',
      emissiveMap: woodTex.emissiveMap,
      emissiveIntensity: 0.65,
    });
    const pedMesh = new THREE.Mesh(pedGeo, pedMat);
    pedMesh.position.y = 0.06;
    pedestalGroup.add(pedMesh);

    // Luminous golden halo ring around the center pedestal
    const haloGeo = new THREE.TorusGeometry(1.24, 0.025, 16, 80);
    const haloMat = new THREE.MeshBasicMaterial({
      color: '#f5d276',
      transparent: true,
      opacity: 0.9,
    });
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    haloMesh.rotation.x = Math.PI / 2;
    haloMesh.position.y = 0.16;
    pedestalGroup.add(haloMesh);

    // Upper overhead golden spotlight ring (mirroring CIAO Energy's signature top light halo!)
    const topHaloGeo = new THREE.TorusGeometry(1.38, 0.02, 16, 80);
    const topHaloMat = new THREE.MeshBasicMaterial({
      color: '#f5d887',
      transparent: true,
      opacity: 0.45,
    });
    const topHalo = new THREE.Mesh(topHaloGeo, topHaloMat);
    topHalo.rotation.x = Math.PI / 2;
    topHalo.position.set(0, 3.82, RING_RADIUS);
    scene.add(topHalo);

    // Floating warm golden Afro dust / botanical pollen particles
    const partCount = 95;
    const partPositions = new Float32Array(partCount * 3);
    for (let i = 0; i < partCount; i++) {
      partPositions[i * 3] = (Math.random() - 0.5) * 16;
      partPositions[i * 3 + 1] = Math.random() * 6.5 - 0.8;
      partPositions[i * 3 + 2] = (Math.random() - 0.5) * 12 + 1.5;
    }
    const partGeo = new THREE.BufferGeometry();
    partGeo.setAttribute('position', new THREE.BufferAttribute(partPositions, 3));
    const partMat = new THREE.PointsMaterial({
      color: '#f5d57d',
      size: 0.048,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const dustParticles = new THREE.Points(partGeo, partMat);
    scene.add(dustParticles);

    // --- BUILD ALL 3D PRODUCT VESSELS ON THIS SHELF ---
    const productRoot = new THREE.Group();
    scene.add(productRoot);

    const entries: ProductMeshEntry[] = shelfProducts.map((p, idx) => {
      // Stagger background GLB fetches so hero product & WebP thumbnails get priority on slow links
      const delayMs = idx === 0 ? 0 : idx === 1 || idx === shelfProducts.length - 1 ? 240 : 400 + idx * 180;
      const entry = buildProductVesselMesh(p, langRef.current, delayMs);
      productRoot.add(entry.group);
      return entry;
    });
    entriesRef.current = entries;

    // Sync initial emissive state if entering directly into composition mode
    if (inspectModeRef.current === 'composition') {
      const activeIdx = Math.round(targetIndexRef.current);
      entries[activeIdx]?.labelBundle.redrawEmissive(activeBandRef.current, langRef.current);
    }

    // Raycaster for clicking any 3D product directly
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const onPointerDown = (e: PointerEvent) => {
      if (inspectModeRef.current !== 'shelf') return;
      dragStateRef.current = {
        dragging: true,
        startX: e.clientX,
        startTarget: targetIndexRef.current,
        moved: false,
      };
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouseTiltRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseTiltRef.current.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (!dragStateRef.current.dragging || inspectModeRef.current !== 'shelf') return;
      const dx = e.clientX - dragStateRef.current.startX;
      if (Math.abs(dx) > 6) dragStateRef.current.moved = true;

      // Fluid 1:1 tactile rotary drag
      const sensitivity = Math.max(155, rect.width * 0.16);
      targetIndexRef.current = dragStateRef.current.startTarget - dx / sensitivity;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (inspectModeRef.current === 'shelf' && dragStateRef.current.dragging) {
        dragStateRef.current.dragging = false;

        if (!dragStateRef.current.moved) {
          // Raycast click to check which 3D vessel was clicked
          const rect = renderer.domElement.getBoundingClientRect();
          pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
          raycaster.setFromCamera(pointer, camera);

          let clickedIdx = -1;
          for (let i = 0; i < entries.length; i++) {
            const hits = raycaster.intersectObject(entries[i].group, true);
            if (hits.length > 0) {
              clickedIdx = i;
              break;
            }
          }

          if (clickedIdx >= 0) {
            const currNearest =
              ((Math.round(currentIndexRef.current) % entries.length) + entries.length) %
              entries.length;
            if (clickedIdx === currNearest) {
              // Clicking the centered hero product opens Penumbra Composition Mode!
              setInspectMode('composition');
              setActiveBandIdx(0);
              soundEngine.playSpotlightWhoosh('in');
              setTimeout(() => soundEngine.playChime(0), 140);
            } else {
              // Clicking a neighbor smoothly rotates the Afro shelf to bring it front & center
              const N = entries.length;
              let diff = clickedIdx - currNearest;
              if (diff > N / 2) diff -= N;
              if (diff < -N / 2) diff += N;
              targetIndexRef.current = Math.round(currentIndexRef.current) + diff;
              const wrapped = ((Math.round(targetIndexRef.current) % N) + N) % N;
              setSelectedIndex(wrapped);
              soundEngine.playShelfTick();
            }
          }
        } else {
          // Snap gently to nearest product after drag release
          const N = entries.length;
          const snapped = Math.round(targetIndexRef.current);
          targetIndexRef.current = snapped;
          const wrapped = ((snapped % N) + N) % N;
          setSelectedIndex(wrapped);
        }
      } else if (inspectModeRef.current !== 'shelf' && e.target === renderer.domElement) {
        // Clicking directly on the 3D bottle while inspecting switches smoothly to Composition Penumbra or cycles active glowing band!
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const activeIdx =
          ((Math.round(currentIndexRef.current) % entries.length) + entries.length) %
          entries.length;
        const heroEntry = entries[activeIdx];
        if (heroEntry && raycaster.intersectObject(heroEntry.group, true).length > 0) {
          if (inspectModeRef.current === 'overview') {
            setInspectMode('composition');
            setActiveBandIdx(0);
            soundEngine.playSpotlightWhoosh('in');
            setTimeout(() => soundEngine.playChime(0), 120);
          } else {
            setActiveBandIdx((prev) => {
              const next = (prev + 1) % 4;
              soundEngine.playChime(next);
              return next;
            });
          }
        }
      }
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 520;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);
    const resizeObs = new ResizeObserver(onResize);
    resizeObs.observe(container);

    // Animation loop — 60fps spring-damped 3D rotary physics & dynamic penumbra lighting
    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isStageVisibleRef.current || document.hidden) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const mode = inspectModeRef.current;
      const isDark = themeRef.current === 'dark';
      const N = entries.length || 1;

      // Smooth exponential spring lerp for CIAO-level buttery rotation
      const lerpAlpha = 1 - Math.exp(-8.5 * dt);
      currentIndexRef.current += (targetIndexRef.current - currentIndexRef.current) * lerpAlpha;

      // Trigger subtle wooden tick whenever passing an integer product index during drag
      const roundedIdx = ((Math.round(currentIndexRef.current) % N) + N) % N;
      if (roundedIdx !== lastAudioIndexRef.current && mode === 'shelf') {
        lastAudioIndexRef.current = roundedIdx;
        soundEngine.playShelfTick();
        setSelectedIndex(roundedIdx);
      }

      const angleStep = (Math.PI * 2) / Math.max(N, 5);
      const shelfAngle = -currentIndexRef.current * angleStep;

      // Rotate the carved Afro wooden shelf continuously in sync!
      shelfGroup.rotation.y = shelfAngle;
      upperBgShelf.rotation.y = shelfAngle * 0.45;

      // Smoothly transition lighting between Shelf Mode, Overview Mode & Soft Warm Shadow Composition Mode
      const isPenumbra = mode === 'composition';
      const isInspect = mode !== 'shelf';
      const exitLerp = Math.min(1, lerpAlpha * 2.1);

      const targetAmbient = isPenumbra ? 0.42 : isInspect ? 0.56 : isDark ? 0.85 : 1.45;
      const targetHemi = isPenumbra ? 0.28 : isInspect ? 0.48 : isDark ? 0.78 : 1.3;
      const targetKey = isPenumbra ? 9.5 : isInspect ? 44 : isDark ? 52 : 66;
      const targetRimL = isPenumbra ? 4.4 : isInspect ? 22 : isDark ? 24 : 18;
      const targetRimR = isPenumbra ? 3.8 : isInspect ? 18 : isDark ? 18 : 14;
      const targetEnvInt = isPenumbra ? 0.16 : isInspect ? 0.72 : 0.9;
      const targetPenSpot = 0;

      ambientLight.intensity += (targetAmbient - ambientLight.intensity) * lerpAlpha;
      hemiLight.intensity += (targetHemi - hemiLight.intensity) * lerpAlpha;
      keyLight.intensity += (targetKey - keyLight.intensity) * lerpAlpha;
      rimLeft.intensity += (targetRimL - rimLeft.intensity) * lerpAlpha;
      rimRight.intensity += (targetRimR - rimRight.intensity) * lerpAlpha;
      scene.environmentIntensity += (targetEnvInt - scene.environmentIntensity) * lerpAlpha;
      penumbraSpot.intensity += (targetPenSpot - penumbraSpot.intensity) * lerpAlpha;

      rimLeft.distance = isPenumbra ? 8.5 : 18;
      rimRight.distance = isPenumbra ? 8.5 : 18;
      rimLeft.decay = isPenumbra ? 1.85 : 1.5;
      rimRight.decay = isPenumbra ? 1.85 : 1.5;

      // Center hero vessel neatly between left product card & right composition description slide
      const activeEntry = entries[roundedIdx];
      const activeH = activeEntry ? activeEntry.bodyHeight : 2.5;
      const heroOffsetX = 0;
      const bandOffsetY = isPenumbra ? (1.5 - activeBandRef.current) * 0.12 : 0;

      rimLeft.position.x += ((isPenumbra ? heroOffsetX - 2.0 : -5.2) - rimLeft.position.x) * lerpAlpha;
      rimLeft.position.y += ((isPenumbra ? activeH * 0.58 : 3.6) - rimLeft.position.y) * lerpAlpha;
      rimLeft.position.z += ((isPenumbra ? RING_RADIUS + 0.55 - 1.75 : 2.8) - rimLeft.position.z) * lerpAlpha;

      rimRight.position.x += ((isPenumbra ? heroOffsetX + 2.0 : 5.2) - rimRight.position.x) * lerpAlpha;
      rimRight.position.y += ((isPenumbra ? activeH * 0.46 : 3.2) - rimRight.position.y) * lerpAlpha;
      rimRight.position.z += ((isPenumbra ? RING_RADIUS + 0.55 - 1.75 : 2.4) - rimRight.position.z) * lerpAlpha;

      // Plunge shelves, pedestal & background completely out of sight during Inspect/Composition
      outerRimMat.emissiveIntensity += ((isInspect ? 0.0 : 0.48) - outerRimMat.emissiveIntensity) * exitLerp;
      bgShelfMat.opacity += ((isInspect ? 0.0 : 0.28) - bgShelfMat.opacity) * exitLerp;
      haloMat.opacity += ((isInspect ? 0.0 : 0.88) - haloMat.opacity) * exitLerp;
      topHaloMat.opacity += ((isInspect ? 0.0 : 0.45) - topHaloMat.opacity) * exitLerp;
      pedestalGroup.position.y += ((isInspect ? -8.5 : -0.02) - pedestalGroup.position.y) * exitLerp;
      shelfGroup.position.y += ((isInspect ? -9.2 : 0) - shelfGroup.position.y) * exitLerp;
      pedestalGroup.visible = pedestalGroup.position.y > -3.5;
      shelfGroup.visible = shelfGroup.position.y > -3.5;
      upperBgShelf.visible = bgShelfMat.opacity > 0.02;
      topHalo.visible = topHaloMat.opacity > 0.02;
      partMat.opacity += ((isPenumbra ? 0.14 : isInspect ? 0.24 : 0.55) - partMat.opacity) * lerpAlpha;

      // Dynamic camera framing: centered & larger in composition mode without top clipping
      const camTargetX = isInspect ? mouseTiltRef.current.x * 0.1 : mouseTiltRef.current.x * 0.28;
      const camTargetY = isInspect ? activeH * 0.5 + bandOffsetY * 0.4 : 1.95 + mouseTiltRef.current.y * 0.12;
      const camTargetZ = isPenumbra ? 9.95 : isInspect ? 10.45 : 10.65;

      camera.position.x += (camTargetX - camera.position.x) * lerpAlpha;
      camera.position.y += (camTargetY - camera.position.y) * lerpAlpha;
      camera.position.z += (camTargetZ - camera.position.z) * lerpAlpha;
      camera.lookAt(
        isInspect ? heroOffsetX * 0.12 : 0,
        isInspect ? activeH * 0.48 + bandOffsetY * 0.22 : 1.28,
        isInspect ? RING_RADIUS + 0.55 : 0.8
      );

      const penumbraSilhouetteTint = new THREE.Color('#382b20');
      const penumbraLabelTint = new THREE.Color('#5a4938');
      const fullLabelTint = new THREE.Color('#ffffff');

      // Position & animate each 3D cosmetic bottle/jar along the rotating Afro curved shelf
      entries.forEach((entry, idx) => {
        // Compute circular shortest offset from current continuous index
        let rel = idx - currentIndexRef.current;
        while (rel > N / 2) rel -= N;
        while (rel < -N / 2) rel += N;

        const theta = rel * angleStep;
        const absRel = Math.abs(rel);
        const isHero = idx === roundedIdx;

        // Default shelf circular coordinates
        let tx = Math.sin(theta) * RING_RADIUS;
        let tz = Math.cos(theta) * RING_RADIUS;
        let ty = 0.02;
        let tScale = Math.max(0.74, 0.94 - absRel * 0.07);
        let tRotX = 0;
        let tRotY = theta * 0.42;
        let tRotZ = 0;

        if (!isInspect) {
          entry.group.visible = true;
          const centerProximity = Math.max(0, 1 - absRel * 1.15);
          ty = 0.04 + centerProximity * (0.18 + Math.sin(elapsed * 2.1) * 0.045);
          tScale += centerProximity * 0.09;
          tRotZ = centerProximity * Math.sin(elapsed * 1.15) * 0.035;
          tRotY = theta * 0.55 + centerProximity * (mouseTiltRef.current.x * 0.22);
        } else if (isHero) {
          entry.group.visible = true;
          // Full bottle cleanly framed between left side-info card & right 4 composition icons — zero top clipping!
          tx = heroOffsetX;
          tz = RING_RADIUS + 0.55;
          ty = 0.02 + Math.sin(elapsed * 1.7) * 0.02;
          tScale = entry.bodyHeight < 2.2 ? 1.3 : 0.96;

          if (mode === 'overview') {
            // Dramatic tilted front hero presentation (fully studio-lit!)
            tRotY = mouseTiltRef.current.x * 0.28 + Math.sin(elapsed * 0.9) * 0.08;
            tRotZ = -0.1;
            tRotX = 0.04;
          } else {
            // TRUE PENUMBRA COMPOSITION MODE: Smooth 180° spin revealing ONLY the glowing active band!
            tRotY = Math.PI + mouseTiltRef.current.x * 0.1;
            tRotZ = -0.04;
            tRotX = (activeBandRef.current - 1.5) * 0.02;
          }
        } else {
          // Non-selected products completely drop away out of sight so nothing peeks into penumbra corners!
          tx = Math.sin(theta) * (RING_RADIUS + 7.5);
          tz = Math.cos(theta) * RING_RADIUS - 8.5;
          ty = -9.5;
          tScale = 0.15;
          if (entry.group.position.y < -1.8) {
            entry.group.visible = false;
          }
        }

        const posLerp = isInspect && !isHero ? exitLerp : lerpAlpha;
        entry.group.position.x += (tx - entry.group.position.x) * posLerp;
        entry.group.position.y += (ty - entry.group.position.y) * posLerp;
        entry.group.position.z += (tz - entry.group.position.z) * posLerp;

        entry.group.scale.x += (tScale - entry.group.scale.x) * posLerp;
        entry.group.scale.y += (tScale - entry.group.scale.y) * posLerp;
        entry.group.scale.z += (tScale - entry.group.scale.z) * posLerp;

        entry.group.rotation.x += (tRotX - entry.group.rotation.x) * lerpAlpha;
        entry.group.rotation.y += (tRotY - entry.group.rotation.y) * lerpAlpha;
        entry.group.rotation.z += (tRotZ - entry.group.rotation.z) * lerpAlpha;

        // Smoothly darken white porcelain shoulders/caps & inactive label print into deep penumbra silhouette!
        entry.shellMaterials.forEach(({ mat, baseColor }) => {
          const targetCol = isPenumbra && isHero ? penumbraSilhouetteTint : baseColor;
          mat.color.lerp(targetCol, lerpAlpha);
        });
        entry.labelMaterial.color.lerp(
          isPenumbra && isHero ? penumbraLabelTint : fullLabelTint,
          lerpAlpha
        );
        entry.shadowMat.opacity += ((isInspect ? 0 : 0.42) - entry.shadowMat.opacity) * lerpAlpha;

        // Smoothly drive crisp engraved emissive glow ONLY for the single selected composition band!
        const targetEmissive = isPenumbra && isHero ? 1.85 : 0;
        entry.labelMaterial.emissiveIntensity +=
          (targetEmissive - entry.labelMaterial.emissiveIntensity) * lerpAlpha;
      });

      // Gently drift warm golden botanical particles
      dustParticles.rotation.y = elapsed * 0.035;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      resizeObs.disconnect();

      entries.forEach((e) => e.dispose());
      entriesRef.current = [];
      outerRimGeo.dispose();
      outerRimMat.dispose();
      topPlankGeo.dispose();
      topPlankMat.dispose();
      goldTrimMat.dispose();
      trimTopGeo.dispose();
      trimBotGeo.dispose();
      bgShelfGeo.dispose();
      bgShelfMat.dispose();
      pedGeo.dispose();
      pedMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      topHaloGeo.dispose();
      topHaloMat.dispose();
      partGeo.dispose();
      partMat.dispose();
      woodTex.map.dispose();
      woodTex.bumpMap.dispose();
      woodTex.emissiveMap.dispose();
      envRT.dispose();
      renderer.dispose();
    };
  }, [logosReady, shelfProducts, activeShelf.woodTone]);

  if (!activeProduct) return null;

  const priceInfo = getEffectivePrice(activeProduct);
  const currentBand = activeProduct.composition[activeBandIdx] || activeProduct.composition[0];

  // Dynamic ambient backdrop gradient (warm softer espresso shadow instead of pitch black)
  const stageBackdropStyle: React.CSSProperties =
    inspectMode === 'composition'
      ? {
          background: `radial-gradient(circle at 50% 50%, ${currentBand.highlightColor}22 0%, #2d231b 42%, #1a130e 100%)`,
        }
      : inspectMode === 'overview'
      ? {
          background:
            theme === 'dark'
              ? `radial-gradient(circle at 52% 48%, ${activeProduct.accentColor}44 0%, #140d07 52%, #070503 100%)`
              : `radial-gradient(circle at 52% 48%, ${activeProduct.accentColor}38 0%, #f5ebd9 56%, #ebe0cc 100%)`,
        }
      : {
          background:
            theme === 'dark'
              ? `radial-gradient(ellipse at 50% 44%, ${activeProduct.accentColor}26 0%, #110b07 54%, #090705 100%)`
              : `radial-gradient(ellipse at 50% 42%, ${activeProduct.accentColor}2e 0%, #f7efe2 54%, #eee1cd 100%)`,
        };

  const inspectInfoCard =
    inspectMode === 'composition' ? (
      <div className="rounded-3xl p-5 sm:p-6 border border-[#d4af37]/45 shadow-2xl text-[#f8f2e6] bg-[#221a14]/82 backdrop-blur-2xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d4af37]/20 border border-[#d4af37]/45 text-[#fae29c] text-[11px] font-bold tracking-[0.16em] uppercase mb-3">
          <span>✦ 0{activeBandIdx + 1} / 04</span>
          <span>•</span>
          <span>{currentBand.badge[language]}</span>
        </div>

        <h2 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-white mb-1.5 break-words">
          {currentBand.title[language]}
        </h2>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#f2c962] mb-3.5">
          {currentBand.subtitle[language]}
        </p>
        <p className="text-sm sm:text-[15px] leading-relaxed text-[#f2e8d9] mb-4">
          {currentBand.description[language]}
        </p>

        {/* Mode d'emploi mini strip */}
        <div className="rounded-2xl bg-[#16100c]/60 border border-white/12 p-3.5 mb-4">
          <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f2c962] mb-1">
            {t.hero.usageTitle} • {activeProduct.name[language]} ({activeProduct.volume})
          </div>
          <p className="text-xs text-[#e2d4be] leading-relaxed">
            {activeProduct.usage[language]}
          </p>
        </div>

        {/* Price & Quick Order Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/12">
          <div>
            {priceInfo.discountPercent > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-xs line-through text-[#c2b29a]">
                  {formatPrice(priceInfo.original)}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#c86d44] text-white">
                  -{priceInfo.discountPercent}%
                </span>
              </div>
            )}
            <div className="font-display text-xl font-extrabold text-[#f5d276] whitespace-nowrap">
              {formatPrice(priceInfo.final)}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => addToCart(activeProduct.id, 1)}
              className="px-4 py-2.5 rounded-full border border-[#d4af37]/45 bg-white/8 hover:bg-white/15 text-xs font-semibold text-white transition-all cursor-pointer whitespace-nowrap"
            >
              + {t.hero.addToCart}
            </button>
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => openOrderModal(activeProduct.id)}
              className="btn-gold px-5 py-2.5 rounded-full text-xs flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              {t.hero.orderBtn}
            </button>
          </div>
        </div>
      </div>
    ) : (
      <div className="glass-panel-strong rounded-3xl p-5 sm:p-6 border border-[#d4af37]/35 shadow-2xl">
        <div className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#d4af37] mb-2">
          {activeProduct.volume} • {t.hero.inStock}
        </div>
        <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight mb-2">
          {activeProduct.name[language]}
        </h2>
        <p className="font-serif-luxury italic text-lg text-[#c7962c] mb-3.5">
          {activeProduct.tagline[language]}
        </p>
        <p className="text-sm leading-relaxed text-[var(--text-secondary)] mb-5">
          {activeProduct.description[language]}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => enterComposition(0)}
            className="btn-gold px-5 py-2.5 rounded-full text-xs flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="w-4 h-4" />
            {t.hero.inspectBtn}
          </button>
          <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => openOrderModal(activeProduct.id)}
            className="glass-pill px-5 py-2.5 rounded-full text-xs font-bold hover:border-[#d4af37] transition-all cursor-pointer whitespace-nowrap"
          >
            {t.hero.orderBtn} — {formatPrice(priceInfo.final)}
          </button>
        </div>
      </div>
    );

  // Matching right-hand interactive composition slide ("la même description dans un slide à droite du produit")
  const compositionSlideCard = (
    <div
      onPointerDown={(e) => e.stopPropagation()}
      className={`rounded-3xl p-5 sm:p-6 border shadow-2xl transition-all duration-500 backdrop-blur-2xl ${
        inspectMode === 'composition' || theme === 'dark'
          ? 'bg-[#221a14]/82 border-[#d4af37]/45 text-[#f8f2e6]'
          : 'glass-panel-strong border-[#d4af37]/40 text-[var(--text-primary)]'
      }`}
    >
      {/* Top 4 Active Icon Selector Tabs + Prev/Next Slide Controls */}
      <div className="flex items-center justify-between gap-2 pb-3.5 mb-3.5 border-b border-[#d4af37]/25">
        <div className="flex items-center gap-1.5">
          {activeProduct.composition.map((band, idx) => {
            const IconComp = COMP_ICONS[band.icon] || Sparkles;
            const isAct = idx === activeBandIdx;
            return (
              <button
                type="button"
                key={band.id}
                aria-label={`${idx + 1}. ${band.title[language]}`}
                onClick={(e) => {
                  e.stopPropagation();
                  if (inspectMode !== 'composition') {
                    enterComposition(idx);
                  } else {
                    setActiveBandIdx(idx);
                    soundEngine.playChime(idx);
                  }
                }}
                title={band.title[language]}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer ${
                  isAct
                    ? 'bg-gradient-to-br from-[#fae29c] via-[#d4af37] to-[#9b6f17] text-[#140c04] scale-105 shadow-[0_0_20px_rgba(212,175,55,0.65)] ring-2 ring-white/75'
                    : inspectMode === 'composition' || theme === 'dark'
                    ? 'bg-[#2c2118]/90 border border-[#d4af37]/35 text-[#f2e4cc] hover:border-[#d4af37]'
                    : 'bg-white/70 border border-[#d4af37]/35 text-[#3a2818] hover:border-[#d4af37]'
                }`}
              >
                <IconComp className="w-4 h-4 pointer-events-none" />
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label={language === 'fr' ? 'Slide précédent' : 'Previous slide'}
            onClick={(e) => {
              e.stopPropagation();
              stepCompositionBand(-1);
            }}
            className="w-8 h-8 rounded-full border border-[#d4af37]/40 flex items-center justify-center hover:bg-[#d4af37] hover:text-[#140c04] transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-[11px] font-mono font-bold tracking-wider px-1.5 opacity-85">
            0{activeBandIdx + 1}/04
          </span>
          <button
            type="button"
            aria-label={language === 'fr' ? 'Slide suivant' : 'Next slide'}
            onClick={(e) => {
              e.stopPropagation();
              stepCompositionBand(1);
            }}
            className="w-8 h-8 rounded-full border border-[#d4af37]/40 flex items-center justify-center hover:bg-[#d4af37] hover:text-[#140c04] transition-all cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Animated Active Slide Content matching the Left Description */}
      <div
        key={`${activeProduct.id}-${activeBandIdx}-${language}`}
        className="animate-slide-fade"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d4af37]/18 border border-[#d4af37]/40 text-[#c99527] text-[11px] font-bold tracking-[0.16em] uppercase mb-2.5">
          <span>{currentBand.badge[language]}</span>
        </div>

        <h3 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight mb-1">
          {currentBand.title[language]}
        </h3>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d4af37] mb-3">
          {currentBand.subtitle[language]}
        </p>
        <p
          className={`text-sm sm:text-[15px] leading-relaxed mb-4 ${
            inspectMode === 'composition' || theme === 'dark'
              ? 'text-[#f2e8d9]'
              : 'text-[var(--text-secondary)]'
          }`}
        >
          {currentBand.description[language]}
        </p>
      </div>

      {/* Slide Progress Dots */}
      <div className="flex items-center gap-2 pt-2">
        {activeProduct.composition.map((band, idx) => (
          <button
            type="button"
            key={`dot-${band.id}`}
            aria-label={`${idx + 1}. ${band.title[language]}`}
            onClick={(e) => {
              e.stopPropagation();
              if (inspectMode !== 'composition') {
                enterComposition(idx);
              } else {
                setActiveBandIdx(idx);
                soundEngine.playChime(idx);
              }
            }}
            className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
              idx === activeBandIdx
                ? 'w-8 bg-[#d4af37]'
                : 'w-2.5 bg-[#d4af37]/30 hover:bg-[#d4af37]/60'
            }`}
          />
        ))}
      </div>
    </div>
  );

  return (
    <section
      ref={sectionRef}
      id="boutique-3d"
      className="relative w-full min-h-[100vh] flex flex-col justify-between overflow-hidden transition-all duration-700 select-none"
      style={stageBackdropStyle}
    >
      {/* Soft Warm Shadow Vignette Overlay during Composition Mode */}
      <div
        className={`pointer-events-none absolute inset-0 z-0 transition-opacity duration-700 ${
          inspectMode === 'composition' ? 'opacity-100' : 'opacity-40'
        }`}
        style={{
          background:
            inspectMode === 'composition'
              ? 'radial-gradient(circle at 50% 50%, transparent 24%, rgba(28,20,14,0.34) 64%, rgba(16,11,8,0.68) 100%)'
              : theme === 'dark'
              ? 'radial-gradient(circle at 50% 46%, transparent 32%, rgba(5,3,2,0.72) 100%)'
              : 'radial-gradient(circle at 50% 46%, transparent 45%, rgba(160,115,65,0.16) 100%)',
        }}
      />

      {/* TOP STAGE BAR: Boutique Shelf Switcher OR Back Button (Strictly Above the Stage) */}
      <div className="relative z-30 pt-28 sm:pt-32 pb-2 px-4 sm:px-8 max-w-7xl mx-auto w-full flex flex-wrap items-center justify-between gap-3 pointer-events-none">
        {inspectMode === 'shelf' ? (
          <div className="pointer-events-auto flex flex-wrap items-center gap-2">
            <span className="hidden md:inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.2em] uppercase text-[var(--text-muted)] mr-1">
              <Layers className="w-3.5 h-3.5 text-[#d4af37]" />
              {t.hero.shelfSwitchLabel}
            </span>
            {BOUTIQUE_SHELVES.map((shelf) => {
              const isAct = shelf.id === activeShelfId;
              return (
                <button
                  type="button"
                  key={shelf.id}
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() => handleShelfChange(shelf.id)}
                  className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer flex items-center gap-2 ${
                    isAct
                      ? 'btn-gold shadow-lg'
                      : 'glass-pill text-[var(--text-secondary)] hover:border-[#d4af37]/60'
                  }`}
                >
                  <span className="font-mono text-[10px] opacity-75">{shelf.number}</span>
                  <span className="truncate max-w-[160px] sm:max-w-none">
                    {shelf.title[language].split('—')[0].trim()}
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="pointer-events-auto flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={exitInspect}
              className="px-4 py-2.5 rounded-full text-xs font-semibold flex items-center gap-2 bg-[#140e09]/90 backdrop-blur-xl border border-[#d4af37]/45 text-[#f8f2e6] hover:border-[#d4af37] transition-all cursor-pointer shadow-lg"
            >
              <ArrowLeft className="w-4 h-4 text-[#d4af37]" />
              {t.hero.backToShelf}
            </button>

            <div className="p-1 rounded-full flex items-center gap-1 bg-[#140e09]/90 backdrop-blur-xl border border-[#d4af37]/35 shadow-lg">
              <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => {
                  setInspectMode('overview');
                  soundEngine.playChime(0);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  inspectMode === 'overview'
                    ? 'btn-gold'
                    : 'text-[#e8d9be] hover:text-white'
                }`}
              >
                {t.hero.overviewMode}
              </button>
              <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => enterComposition(activeBandIdx)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  inspectMode === 'composition'
                    ? 'btn-gold'
                    : 'text-[#e8d9be] hover:text-white'
                }`}
              >
                ✦ {t.hero.compositionMode}
              </button>
            </div>
          </div>
        )}

        {/* Active Shelf Subtitle Pill */}
        {inspectMode === 'shelf' && (
          <div className="pointer-events-auto hidden lg:flex items-center gap-2 glass-pill px-4 py-2 rounded-full text-xs text-[var(--text-secondary)]">
            <span className="w-2 h-2 rounded-full bg-[#d4af37] animate-pulse" />
            <span>{activeShelf.subtitle[language]}</span>
          </div>
        )}
      </div>

      {/* DEDICATED INTERACTIVE PRODUCT STAGE (Strictly Between Top Bar & Bottom Info Dock — Zero Text Overlap!) */}
      <div className="relative flex-1 w-full min-h-[360px] sm:min-h-[430px] lg:min-h-[500px] flex items-center">
        {/* Giant Background Architectural Typography */}
        <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden">
          <div
            className={`font-display font-extrabold uppercase tracking-[0.14em] text-center leading-none transition-all duration-700 ${
              inspectMode === 'composition'
                ? 'text-[10vw] opacity-[0.04] text-[#f5d276]'
                : theme === 'dark'
                ? 'text-[11vw] opacity-[0.035] text-[#f5d276]'
                : 'text-[11vw] opacity-[0.05] text-[#6d4515]'
            }`}
          >
            {activeProduct.shortName[language]}
          </div>
        </div>

        {/* Interactive WebGL Canvas — bounded inside the unobstructed stage */}
        <div
          ref={mountRef}
          className={`absolute inset-0 z-10 ${
            inspectMode === 'shelf' ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'
          }`}
        />

        {/* Stage Overlays: Far-Edge Arrows (Shelf) OR Side Panels (Inspect Desktop) */}
        <div className="relative z-20 flex items-center justify-between px-4 sm:px-8 max-w-7xl mx-auto w-full pointer-events-none">
          {inspectMode === 'shelf' ? (
            <>
              <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => stepShelf(-1)}
                aria-label="Previous product"
                className="pointer-events-auto w-11 h-11 sm:w-12 sm:h-12 rounded-full glass-panel flex items-center justify-center text-[var(--text-primary)] hover:border-[#d4af37] hover:scale-105 transition-all cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => stepShelf(1)}
                aria-label="Next product"
                className="pointer-events-auto w-11 h-11 sm:w-12 sm:h-12 rounded-full glass-panel flex items-center justify-center text-[var(--text-primary)] hover:border-[#d4af37] hover:scale-105 transition-all cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          ) : (
            <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-5 py-2">
              {/* LEFT PANEL: Product & Overview / Usage / Order (Desktop only so mobile bottle stays 100% unobstructed) */}
              <div className="hidden lg:block lg:col-span-4 pointer-events-auto">
                {inspectInfoCard}
              </div>

              {/* Center Spacer for the Centered Illuminated Product */}
              <div className="hidden lg:block lg:col-span-4" />

              {/* RIGHT SLIDE PANEL: Interactive Active Composition Slide with Matching Description */}
              <div className="hidden lg:block lg:col-span-4 pointer-events-auto">
                {compositionSlideCard}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* BOTTOM DOCK: Cleanly Below the Product Stage (Never Covers the Bottle!) */}
      <div
        className={`relative z-30 w-full ${
          inspectMode === 'shelf'
            ? 'border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/82 backdrop-blur-xl py-4 sm:py-5 px-4 sm:px-8'
            : 'pb-5 px-4 sm:px-8'
        }`}
      >
        <div className="max-w-5xl mx-auto w-full flex flex-col items-center text-center">
          {inspectMode === 'shelf' ? (
            <div className="flex flex-col items-center w-full">
              <div className="inline-flex items-center gap-2 mb-1">
                <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#d4af37]">
                  {activeProduct.volume}
                </span>
                <span className="text-[var(--text-muted)]">•</span>
                <span className="text-xs font-extrabold text-[var(--text-primary)]">
                  {formatPrice(priceInfo.final)}
                </span>
                {priceInfo.discountPercent > 0 && (
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-[#c86d44] text-white">
                    -{priceInfo.discountPercent}%
                  </span>
                )}
              </div>

              <h1 className="font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-tight leading-none mb-1.5">
                {activeProduct.shortName[language]}
              </h1>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-lg mb-3.5">
                {activeProduct.tagline[language]}
              </p>

              {/* Primary Hero Action Pills */}
              <div className="flex flex-wrap items-center justify-center gap-2.5 mb-3.5">
                <button
                  onClick={() => enterComposition(0)}
                  className="btn-gold px-5 py-2 rounded-full text-xs sm:text-sm flex items-center gap-2 cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  {t.hero.inspectBtn}
                </button>
                <button
                  onClick={() => enterOverview()}
                  className="glass-pill px-4 py-2 rounded-full text-xs sm:text-sm font-semibold hover:border-[#d4af37] transition-all cursor-pointer"
                >
                  {t.hero.overviewMode}
                </button>
                <button
                  onClick={() => openOrderModal(activeProduct.id)}
                  className="glass-pill px-4 py-2 rounded-full text-xs sm:text-sm font-semibold hover:border-[#d4af37] flex items-center gap-2 transition-all cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#d4af37]" />
                  {t.hero.orderBtn}
                </button>
                <ShareButton
                  title={`${activeProduct.name[language]} — La Poupée Bantou`}
                  text={`${activeProduct.name[language]} (${activeProduct.volume}) — ${activeProduct.tagline[language]}`}
                />
                {!isAppInstalled && (
                  <button
                    type="button"
                    onClick={openInstallModal}
                    className="glass-pill inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold hover:border-[#d4af37] transition cursor-pointer"
                    title={t.hero.installBtn}
                  >
                    <Download className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>{t.nav.installApp}</span>
                  </button>
                )}
              </div>

              {/* Glowing Gradient Shelf Scrubber */}
              <div className="w-full max-w-md flex items-center gap-3 mb-1.5">
                <span className="text-[10px] font-mono text-[var(--text-muted)]">
                  0{safeIndex + 1}
                </span>
                <input
                  type="range"
                  min={0}
                  max={Math.max(0, shelfProducts.length - 1)}
                  step={1}
                  value={safeIndex}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setSelectedIndex(val);
                    targetIndexRef.current = val;
                    soundEngine.playShelfTick();
                  }}
                  aria-label="Rotate boutique shelf"
                  className="shelf-scrubber flex-1"
                />
                <span className="text-[10px] font-mono text-[var(--text-muted)]">
                  0{shelfProducts.length}
                </span>
              </div>

              <div className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[var(--text-muted)]">
                {t.hero.dragHint}
              </div>
            </div>
          ) : (
            <div className="w-full flex flex-col items-center gap-4">
              {/* Mobile/Tablet Interactive Slide & Info Cards Placed Cleanly Below the Bottle */}
              <div className="lg:hidden w-full grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                {compositionSlideCard}
                {inspectInfoCard}
              </div>
              <div className="glass-pill px-5 py-2 rounded-full text-[11px] font-medium text-[#efe4d1] bg-[#241b14]/75 border-[#d4af37]/35">
                ✦ {t.hero.penumbraHint}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
