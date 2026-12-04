import * as THREE from 'three';
import type { Language, Product } from '../types';

// Cache loaded brand logos for stamping onto high-DPI 3D bottle labels
const logoCache: Record<string, HTMLImageElement> = {};

function loadImage(src: string): Promise<HTMLImageElement | null> {
  if (logoCache[src]) return Promise.resolve(logoCache[src]);
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      logoCache[src] = img;
      resolve(img);
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export async function preloadBrandLogos() {
  await Promise.all([
    loadImage('./assets/logos/logo-gold-dark.png'),
    loadImage('./assets/logos/logo-gold-light.png'),
    loadImage('./assets/logos/logo-white.png'),
    loadImage('./assets/logos/logo-black.png'),
  ]);
}

// Procedural Carved Afro-Geometric Wooden Shelf Texture (inspired by uploaded Afro wooden shelf & golden circular podium)
export function createAfroWoodShelfTextures(woodTone: 'teak' | 'ebony' | 'mahogany' = 'teak') {
  const width = 1024;
  const height = 256;

  // Diffuse canvas
  const cDiff = document.createElement('canvas');
  cDiff.width = width;
  cDiff.height = height;
  const ctx = cDiff.getContext('2d')!;

  // Bump canvas (for carved geometric relief)
  const cBump = document.createElement('canvas');
  cBump.width = width;
  cBump.height = height;
  const bCtx = cBump.getContext('2d')!;

  // Emissive gold inlay canvas
  const cEmissive = document.createElement('canvas');
  cEmissive.width = width;
  cEmissive.height = height;
  const eCtx = cEmissive.getContext('2d')!;

  const palettes = {
    teak: { base: '#5a3820', dark: '#392010', mid: '#784c2c', gold: '#e3bc59' },
    ebony: { base: '#211812', dark: '#110c09', mid: '#35271d', gold: '#d8ae42' },
    mahogany: { base: '#592919', dark: '#36160c', mid: '#7a3d27', gold: '#ecc76a' },
  };
  const pal = palettes[woodTone];

  // Wood base gradient
  const grad = ctx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0, pal.mid);
  grad.addColorStop(0.5, pal.base);
  grad.addColorStop(1, pal.dark);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Subtle horizontal wood grain fibers
  for (let i = 0; i < 160; i++) {
    const y = Math.random() * height;
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(0,0,0,0.16)' : 'rgba(255,220,175,0.06)';
    ctx.lineWidth = 1 + Math.random() * 2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= width; x += 64) {
      ctx.lineTo(x, y + Math.sin(x * 0.012 + i) * 3.5);
    }
    ctx.stroke();
  }

  // Bump neutral base
  bCtx.fillStyle = '#999999';
  bCtx.fillRect(0, 0, width, height);

  // Emissive black base
  eCtx.fillStyle = '#000000';
  eCtx.fillRect(0, 0, width, height);

  // Gold horizontal framing lines
  const drawFramingLines = (c: CanvasRenderingContext2D, color: string, lw: number) => {
    c.strokeStyle = color;
    c.lineWidth = lw;
    c.beginPath();
    c.moveTo(0, 26);
    c.lineTo(width, 26);
    c.moveTo(0, height - 26);
    c.lineTo(width, height - 26);
    c.stroke();
  };
  drawFramingLines(ctx, pal.gold, 5);
  drawFramingLines(bCtx, '#ffffff', 6);
  drawFramingLines(eCtx, '#b58d2b', 3);

  // Carved Bantu / Kuba geometric triangles, chevrons & diamonds along the shelf rim
  const tileW = 128;
  const count = width / tileW;

  for (let i = 0; i < count; i++) {
    const x0 = i * tileW;
    const drawMotif = (
      c: CanvasRenderingContext2D,
      stroke: string,
      fillAccent: string,
      lw: number
    ) => {
      c.strokeStyle = stroke;
      c.fillStyle = fillAccent;
      c.lineWidth = lw;
      c.lineJoin = 'miter';

      // Twin opposing carved triangles (like the Afro shelves visual!)
      c.beginPath();
      c.moveTo(x0 + 8, height - 42);
      c.lineTo(x0 + 38, 46);
      c.lineTo(x0 + 68, height - 42);
      c.closePath();
      c.stroke();

      // Inner nested triangle
      c.beginPath();
      c.moveTo(x0 + 21, height - 54);
      c.lineTo(x0 + 38, 80);
      c.lineTo(x0 + 55, height - 54);
      c.closePath();
      c.stroke();

      // Diamond emblem with center gold dot
      const cx = x0 + 98;
      const cy = height * 0.5;
      c.beginPath();
      c.moveTo(cx, 48);
      c.lineTo(cx + 24, cy);
      c.lineTo(cx, height - 48);
      c.lineTo(cx - 24, cy);
      c.closePath();
      c.stroke();

      c.beginPath();
      c.arc(cx, cy, 8, 0, Math.PI * 2);
      c.fill();

      // Vertical Kuba accent bars
      c.beginPath();
      c.moveTo(x0 + 74, 54);
      c.lineTo(x0 + 74, height - 54);
      c.stroke();
    };

    drawMotif(ctx, pal.gold, pal.gold, 5.5);
    drawMotif(bCtx, '#222222', '#ffffff', 7);
    drawMotif(eCtx, '#8c6918', '#cca034', 3.5);
  }

  const map = new THREE.CanvasTexture(cDiff);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.ClampToEdgeWrapping;
  map.repeat.set(6, 1);
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(cBump);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.ClampToEdgeWrapping;
  bumpMap.repeat.set(6, 1);

  const emissiveMap = new THREE.CanvasTexture(cEmissive);
  emissiveMap.wrapS = THREE.RepeatWrapping;
  emissiveMap.wrapT = THREE.ClampToEdgeWrapping;
  emissiveMap.repeat.set(6, 1);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;

  return { map, bumpMap, emissiveMap };
}

// Natural light wood grain texture for Savon Noir jar lid
export function createNaturalWoodLidTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0, '#e8cfa9');
  grad.addColorStop(0.5, '#d7b585');
  grad.addColorStop(1, '#c49d69');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 120; i++) {
    const y = (i / 120) * 512;
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(128,84,42,0.16)' : 'rgba(255,244,226,0.14)';
    ctx.lineWidth = 1.5 + Math.random() * 2.5;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= 512; x += 32) {
      ctx.lineTo(x, y + Math.sin(x * 0.02 + i * 0.4) * 5);
    }
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function drawBantuPatternBand(
  ctx: CanvasRenderingContext2D,
  y: number,
  h: number,
  width: number,
  color: string
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 3;

  // Top & bottom thin rules
  ctx.fillRect(0, y, width, 4);
  ctx.fillRect(0, y + h - 4, width, 4);

  const step = 48;
  for (let x = 0; x < width; x += step) {
    // Zigzag triangle
    ctx.beginPath();
    ctx.moveTo(x + 4, y + h - 10);
    ctx.lineTo(x + step * 0.35, y + 10);
    ctx.lineTo(x + step * 0.7, y + h - 10);
    ctx.stroke();

    // Small diamond
    ctx.beginPath();
    ctx.moveTo(x + step * 0.85, y + 12);
    ctx.lineTo(x + step * 0.96, y + h * 0.5);
    ctx.lineTo(x + step * 0.85, y + h - 12);
    ctx.lineTo(x + step * 0.74, y + h * 0.5);
    ctx.closePath();
    ctx.stroke();
  }
  ctx.restore();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 3
) {
  const words = text.split(' ');
  let line = '';
  let currY = y;
  let lineCount = 0;
  for (let i = 0; i < words.length; i++) {
    const test = line + words[i] + ' ';
    if (ctx.measureText(test).width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), x, currY);
      line = words[i] + ' ';
      currY += lineHeight;
      lineCount++;
      if (lineCount >= maxLines - 1) break;
    } else {
      line = test;
    }
  }
  if (line.trim()) {
    ctx.fillText(line.trim(), x, currY);
  }
}

export interface ProductLabelBundle {
  colorMap: THREE.CanvasTexture;
  emissiveMap: THREE.CanvasTexture;
  emissiveCanvas: HTMLCanvasElement;
  redrawColor: (lang: Language) => void;
  redrawEmissive: (activeBandIndex: number | null, lang: Language) => void;
}

// Creates synchronized 360° Front + Back Label textures for a 3D cosmetic vessel
// UV mapping note: CylinderGeometry wraps u=0..1 around Y.
// Front faces +Z at u=0.5 (x = 1024), Back faces -Z at u=0.0/1.0 -> we place Front centered at x=1024 (u=0.5)
// and Back centered at x=0/2048 -> actually rotating CylinderGeometry by Math.PI/2 or placing Front at u=0.25 and Back at u=0.75 is cleaner & avoids UV seam!
// Let's align: Mesh rotated Y so u=0.25 (x=512) faces +Z (FRONT) and u=0.75 (x=1536) faces -Z (BACK)! Zero seam on either front or back!!
export function createProductLabelBundle(
  product: Product,
  lang: Language
): ProductLabelBundle {
  const W = 2048;
  const H = 1024;

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = W;
  colorCanvas.height = H;
  const ctx = colorCanvas.getContext('2d')!;

  const emissiveCanvas = document.createElement('canvas');
  emissiveCanvas.width = W;
  emissiveCanvas.height = H;

  const styleMap = {
    'ivory-gold': {
      bgTop: '#f8f5ef',
      bgBot: '#ece5d8',
      pattern: '#c89b32',
      ink: '#2a1a0d',
      accent: '#b8861e',
      logoSrc: './assets/logos/logo-gold-light.png',
      isDarkBg: false,
    },
    'amber-gold': {
      bgTop: '#e6d2b5',
      bgBot: '#ccb088',
      pattern: '#a47620',
      ink: '#1e1206',
      accent: '#d4a238',
      logoSrc: './assets/logos/logo-gold-light.png',
      isDarkBg: false,
    },
    'cream-noir': {
      bgTop: '#e8d8be',
      bgBot: '#d1bc99',
      pattern: '#18120c',
      ink: '#150f0a',
      accent: '#18120c',
      logoSrc: './assets/logos/logo-black.png',
      isDarkBg: false,
    },
    'ebony-white': {
      bgTop: '#171514',
      bgBot: '#0c0b0a',
      pattern: '#f0e7d8',
      ink: '#f7f2e8',
      accent: '#d4af37',
      logoSrc: './assets/logos/logo-white.png',
      isDarkBg: true,
    },
    'ivory-noir': {
      bgTop: '#f6f2ea',
      bgBot: '#e8dfd1',
      pattern: '#1d140c',
      ink: '#1d140c',
      accent: '#c8992e',
      logoSrc: './assets/logos/logo-black.png',
      isDarkBg: false,
    },
    'crystal-gold': {
      bgTop: '#f4f1ea',
      bgBot: '#e5ded0',
      pattern: '#1a140f',
      ink: '#17110c',
      accent: '#c9972b',
      logoSrc: './assets/logos/logo-black.png',
      isDarkBg: false,
    },
  };

  const baseStyle = styleMap[product.labelStyle] || styleMap['ivory-gold'];
  const st = { ...baseStyle };
  let activeLang: Language = lang;
  const backCenterX = 1536;
  const safeW = 550;
  const bandStartY = 144;
  const bandHeight = 198;

  const colorMap = new THREE.CanvasTexture(colorCanvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.anisotropy = 16;

  const emissiveMap = new THREE.CanvasTexture(emissiveCanvas);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  emissiveMap.anisotropy = 16;

  // In-place high-DPI label renderer (supports instant 0ms FR/EN switch without rebuilding WebGL!)
  const redrawColor = (currentLang: Language) => {
    activeLang = currentLang;
    ctx.clearRect(0, 0, W, H);

    // Unified 360° product color across BOTH Front (0..1024) AND Back (1024..2048) matching the product photo!
    const fullGrad = ctx.createLinearGradient(0, 0, 0, H);
    fullGrad.addColorStop(0, st.bgTop);
    fullGrad.addColorStop(1, st.bgBot);
    ctx.fillStyle = fullGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle Afro-geometric watermark texture wrapping 360° around the vessel
    ctx.save();
    ctx.globalAlpha = 0.055;
    ctx.strokeStyle = st.pattern;
    ctx.lineWidth = 2;
    for (let row = 160; row < H - 160; row += 90) {
      for (let col = 40; col < W - 40; col += 90) {
        ctx.beginPath();
        ctx.moveTo(col, row + 40);
        ctx.lineTo(col + 35, row);
        ctx.lineTo(col + 70, row + 40);
        ctx.stroke();
      }
    }
    ctx.restore();

    // Top & Bottom Afro-geometric bands wrapping 360° front & back (authentic packaging design!)
    drawBantuPatternBand(ctx, 42, 74, W, st.pattern);
    drawBantuPatternBand(ctx, H - 122, 78, W, st.pattern);

    // Draw Brand Logo cleanly centered on Front (x = 512)
    const logoImg = logoCache[st.logoSrc];
    if (logoImg) {
      const aspect = logoImg.width / logoImg.height;
      const drawW = 540;
      const drawH = drawW / aspect;
      ctx.drawImage(logoImg, 512 - drawW * 0.5, 250, drawW, drawH);
    } else {
      ctx.fillStyle = st.accent;
      ctx.font = 'bold 88px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('La Poupée Bantou', 512, 430);
    }

    // Front Product Title & Tagline
    ctx.textAlign = 'center';
    ctx.fillStyle = st.ink;
    ctx.font = '800 44px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(product.shortName[currentLang].toUpperCase(), 512, 695);

    // Accent rule
    ctx.fillStyle = st.accent;
    ctx.fillRect(360, 722, 304, 4);

    // Tagline
    ctx.fillStyle = st.ink;
    ctx.globalAlpha = 0.78;
    ctx.font = '500 26px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(product.tagline[currentLang].slice(0, 44), 512, 770);
    ctx.globalAlpha = 1;

    // Volume black/gold pill badge (like the real "250 ml" / "500g" / "50 ml" badges!)
    ctx.fillStyle = product.labelStyle === 'ebony-white' ? '#d4af37' : '#120d08';
    ctx.beginPath();
    ctx.roundRect(412, 804, 200, 56, 28);
    ctx.fill();
    ctx.fillStyle = product.labelStyle === 'ebony-white' ? '#120d08' : '#f7f1e3';
    ctx.font = '700 28px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(product.volume, 512, 842);

    // --- BACK PANEL (x = 1024..2048, centered at 1536): Same product color + discreet engraved composition ---
    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = st.ink;
    ctx.globalAlpha = 0.45;
    ctx.font = '700 21px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(
      (product.backHeader?.[currentLang] ||
        (currentLang === 'fr' ? 'COMPOSITION ACTIVE' : 'ACTIVE COMPOSITION')
      ).toUpperCase(),
      backCenterX,
      138,
      safeW
    );
    ctx.fillStyle = st.pattern;
    ctx.globalAlpha = 0.22;
    ctx.fillRect(backCenterX - 160, 150, 320, 1.5);

    product.composition.forEach((band, idx) => {
      const by = bandStartY + idx * bandHeight;

      ctx.fillStyle = st.ink;
      ctx.globalAlpha = 0.36;
      ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(
        `0${idx + 1}  •  ${band.badge[currentLang].toUpperCase()}`,
        backCenterX,
        by + 48,
        safeW
      );

      ctx.globalAlpha = 0.52;
      ctx.font = '900 44px "Syne", "Plus Jakarta Sans", sans-serif';
      ctx.fillText(band.title[currentLang].toUpperCase(), backCenterX, by + 104, safeW);

      ctx.globalAlpha = 0.38;
      ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(band.subtitle[currentLang], backCenterX, by + 146, safeW);

      if (idx < 3) {
        ctx.fillStyle = st.pattern;
        ctx.globalAlpha = 0.14;
        ctx.fillRect(backCenterX - 150, by + bandHeight - 10, 300, 1.5);
      }
    });
    ctx.restore();

    colorMap.needsUpdate = true;
  };

  redrawColor(lang);

  // If a custom/uploaded photo is added for a product, sample its central bottle color and apply it front & back!
  if (product.image && (product.image.startsWith('data:') || !product.image.startsWith('./assets/images/'))) {
    void loadImage(product.image).then((img) => {
      if (!img || !img.width || !img.height) return;
      try {
        const sampleCanvas = document.createElement('canvas');
        sampleCanvas.width = 48;
        sampleCanvas.height = 48;
        const sCtx = sampleCanvas.getContext('2d');
        if (!sCtx) return;
        // Sample the central 36% area where the product vessel sits
        const sx = Math.floor(img.width * 0.32);
        const sy = Math.floor(img.height * 0.32);
        const sw = Math.max(1, Math.floor(img.width * 0.36));
        const sh = Math.max(1, Math.floor(img.height * 0.36));
        sCtx.drawImage(img, sx, sy, sw, sh, 0, 0, 48, 48);
        const data = sCtx.getImageData(0, 0, 48, 48).data;
        let r = 0;
        let g = 0;
        let b = 0;
        let count = 0;
        for (let i = 0; i < data.length; i += 4) {
          if (data[i + 3] < 200) continue;
          r += data[i];
          g += data[i + 1];
          b += data[i + 2];
          count++;
        }
        if (count > 0) {
          r = Math.round(r / count);
          g = Math.round(g / count);
          b = Math.round(b / count);
          const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
          const toHex = (rr: number, gg: number, bb: number) =>
            `#${[rr, gg, bb].map((n) => clamp(n).toString(16).padStart(2, '0')).join('')}`;
          st.bgTop = toHex(r + 12, g + 12, b + 12);
          st.bgBot = toHex(r - 14, g - 14, b - 14);
          const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          st.isDarkBg = lum < 0.45;
          st.ink = st.isDarkBg ? '#f7f2e8' : '#1d140c';
          st.logoSrc = st.isDarkBg
            ? './assets/logos/logo-white.png'
            : './assets/logos/logo-gold-light.png';
          redrawColor(activeLang);
        }
      } catch {
        // Ignore CORS-tainted external images cleanly
      }
    });
  }

  // Dynamic Penumbra Spotlight Illuminator: lights up STRICTLY the selected engraved band on the bottle!
  const redrawEmissive = (activeBandIndex: number | null, currentLang: Language) => {
    const eCtx = emissiveCanvas.getContext('2d')!;
    eCtx.clearRect(0, 0, W, H);
    eCtx.fillStyle = '#000000';
    eCtx.fillRect(0, 0, W, H);

    if (activeBandIndex === null || activeBandIndex < 0 || activeBandIndex > 3) {
      emissiveMap.needsUpdate = true;
      return;
    }

    const band = product.composition[activeBandIndex];
    const by = bandStartY + activeBandIndex * bandHeight;
    const midY = by + 94;

    // Soft, focused spotlight beam directly on the engraved bottle surface (zero box border, zero bleed!)
    const halo = eCtx.createRadialGradient(
      backCenterX,
      midY,
      20,
      backCenterX,
      midY,
      290
    );
    halo.addColorStop(0, 'rgba(245, 210, 118, 0.18)');
    halo.addColorStop(0.55, 'rgba(212, 175, 55, 0.06)');
    halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
    eCtx.fillStyle = halo;
    eCtx.fillRect(backCenterX - 310, Math.max(0, by - 12), 620, bandHeight + 16);

    // Fine engraved gold accent hairlines framing the active section
    eCtx.fillStyle = band.highlightColor || '#f5d276';
    eCtx.fillRect(backCenterX - 110, by + 12, 220, 2.5);
    eCtx.fillRect(backCenterX - 110, by + 168, 220, 2.5);

    eCtx.save();
    eCtx.textAlign = 'center';
    eCtx.shadowColor = 'rgba(0, 0, 0, 0.95)';
    eCtx.shadowBlur = 8;
    eCtx.shadowOffsetY = 2;

    // Crisp glowing engraved badge
    eCtx.fillStyle = band.highlightColor || '#f9dc84';
    eCtx.font = '800 28px "Plus Jakarta Sans", sans-serif';
    eCtx.fillText(
      `✦  0${activeBandIndex + 1}  •  ${band.badge[currentLang].toUpperCase()}`,
      backCenterX,
      by + 48,
      safeW
    );

    // Large razor-sharp engraved main title
    eCtx.fillStyle = '#ffffff';
    eCtx.font = '900 56px "Syne", "Plus Jakarta Sans", sans-serif';
    eCtx.fillText(band.title[currentLang].toUpperCase(), backCenterX, by + 108, safeW);

    // Crisp engraved subtitle / key benefit
    eCtx.fillStyle = '#f5e4be';
    eCtx.font = '600 27px "Plus Jakarta Sans", sans-serif';
    eCtx.fillText(band.subtitle[currentLang], backCenterX, by + 150, safeW);
    eCtx.restore();

    emissiveMap.needsUpdate = true;
  };

  redrawEmissive(null, lang);

  return { colorMap, emissiveMap, emissiveCanvas, redrawColor, redrawEmissive };
}
