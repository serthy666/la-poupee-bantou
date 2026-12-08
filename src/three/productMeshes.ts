import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import type { Language, Product } from '../types';
import {
  createNaturalWoodLidTexture,
  createProductLabelBundle,
  type ProductLabelBundle,
} from './textures';

const sharedGltfLoader = new GLTFLoader();
const KNOWN_GLB_IDS = new Set([
  'lait-hydratant-250',
  'lait-hydratant-noir-250',
  'gel-douche-or-500',
  'gel-douche-classique-500',
  'savon-noir-250',
  'serum-anti-taches-50',
  'gommage-exfoliant-220',
  'creme-anti-acnee-100',
]);

function collectMeshDisposables(
  root: THREE.Object3D,
  skipMaterials: Set<THREE.Material>,
  target: Array<{ dispose: () => void }>
) {
  const seen = new Set<unknown>();
  root.traverse((node) => {
    if (!(node instanceof THREE.Mesh)) return;
    if (node.geometry && !seen.has(node.geometry)) {
      seen.add(node.geometry);
      target.push(node.geometry);
    }
    const mats = Array.isArray(node.material) ? node.material : [node.material];
    mats.forEach((mat) => {
      if (!mat || skipMaterials.has(mat) || seen.has(mat)) return;
      seen.add(mat);
      target.push(mat);
      Object.values(mat).forEach((v) => {
        if (v && typeof v === 'object' && 'isTexture' in v && v.isTexture && !seen.has(v)) {
          seen.add(v);
          target.push(v as THREE.Texture);
        }
      });
    });
  });
}

export interface ProductMeshEntry {
  product: Product;
  group: THREE.Group;
  labelMaterial: THREE.MeshPhysicalMaterial;
  shellMaterials: Array<{ mat: THREE.MeshStandardMaterial; baseColor: THREE.Color }>;
  shadowMat: THREE.MeshBasicMaterial;
  labelBundle: ProductLabelBundle;
  bodyHeight: number;
  dispose: () => void;
}

// Builds a bespoke, luxury 3D cosmetic packaging vessel matched to each La Poupée Bantou product
export function buildProductVesselMesh(
  product: Product,
  lang: Language,
  loadDelayMs = 0
): ProductMeshEntry {
  const group = new THREE.Group();
  const labelBundle = createProductLabelBundle(product, lang);
  const disposables: Array<{ dispose: () => void }> = [
    labelBundle.colorMap,
    labelBundle.emissiveMap,
  ];

  // Align cylinder UV so u=0.25 (Front) faces +Z and u=0.75 (Back composition) faces -Z cleanly!
  // In Three.js CylinderGeometry, theta=0 starts at +Z with u=0 -> rotating Y by -Math.PI/2 places u=0.25 at +Z!
  const labelRotationY = -Math.PI / 2;

  const goldMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#e2b84a'),
    metalness: 0.92,
    roughness: 0.2,
  });
  const matteBlackMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#161412'),
    metalness: 0.22,
    roughness: 0.42,
  });
  const glossBlackMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#100e0d'),
    metalness: 0.35,
    roughness: 0.14,
  });
  const ivoryWhiteMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#f7f3ea'),
    metalness: 0.04,
    roughness: 0.16,
    clearcoat: 0.72,
    clearcoatRoughness: 0.14,
  });
  disposables.push(goldMat, matteBlackMat, glossBlackMat, ivoryWhiteMat);

  // Track every non-label shell material so Penumbra Mode can smoothly dim white shoulders/caps into sleek silhouette!
  const shellMaterials: Array<{ mat: THREE.MeshStandardMaterial; baseColor: THREE.Color }> = [
    { mat: goldMat, baseColor: goldMat.color.clone() },
    { mat: matteBlackMat, baseColor: matteBlackMat.color.clone() },
    { mat: glossBlackMat, baseColor: glossBlackMat.color.clone() },
    { mat: ivoryWhiteMat, baseColor: ivoryWhiteMat.color.clone() },
  ];

  const labelMaterial = new THREE.MeshPhysicalMaterial({
    map: labelBundle.colorMap,
    emissive: new THREE.Color('#ffffff'),
    emissiveMap: labelBundle.emissiveMap,
    emissiveIntensity: 0,
    roughness: product.bottleShape === 'wood-jar' ? 0.58 : 0.2,
    metalness: product.bottleShape === 'shower-gold' ? 0.14 : 0.04,
    clearcoat: product.bottleShape === 'wood-jar' ? 0.08 : 0.48,
    clearcoatRoughness: 0.2,
  });
  disposables.push(labelMaterial);

  let bodyHeight = 2.6;

  switch (product.bottleShape) {
    case 'pump': {
      // Lait Hydratant 250ml: Sleek glossy white bottle + curved shoulder + black pump dispenser
      bodyHeight = 2.95;
      const bodyGeo = new THREE.CylinderGeometry(0.56, 0.56, 1.88, 56, 1, true);
      const body = new THREE.Mesh(bodyGeo, labelMaterial);
      body.position.y = 0.96;
      body.rotation.y = labelRotationY;
      group.add(body);

      const baseGeo = new THREE.CylinderGeometry(0.56, 0.53, 0.1, 48);
      const base = new THREE.Mesh(baseGeo, ivoryWhiteMat);
      base.position.y = 0.05;
      group.add(base);

      // Rounded porcelain shoulder
      const shoulderGeo = new THREE.SphereGeometry(0.56, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2);
      const shoulder = new THREE.Mesh(shoulderGeo, ivoryWhiteMat);
      shoulder.scale.y = 0.58;
      shoulder.position.y = 1.9;
      group.add(shoulder);

      // Pump collar (Brushed gold for Édition Noir & Or, matte black otherwise)
      const pumpCollarMat = product.labelStyle === 'ebony-gold' ? goldMat : matteBlackMat;
      const collarGeo = new THREE.CylinderGeometry(0.24, 0.26, 0.34, 40);
      const collar = new THREE.Mesh(collarGeo, pumpCollarMat);
      collar.position.y = 2.34;
      group.add(collar);

      // Pump stem
      const stemGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.34, 32);
      const stem = new THREE.Mesh(stemGeo, matteBlackMat);
      stem.position.y = 2.64;
      group.add(stem);

      // Pump head + sleek curved ergonomic spout (matching Lait Hydratant photo)
      const headGeo = new THREE.CylinderGeometry(0.165, 0.145, 0.13, 36);
      const head = new THREE.Mesh(headGeo, matteBlackMat);
      head.position.y = 2.83;
      group.add(head);

      const spoutShape = new THREE.Shape();
      spoutShape.moveTo(0, -0.04);
      spoutShape.quadraticCurveTo(0.22, -0.02, 0.44, -0.07);
      spoutShape.lineTo(0.44, 0.015);
      spoutShape.quadraticCurveTo(0.22, 0.065, 0, 0.06);
      spoutShape.closePath();

      const spoutGeo = new THREE.ExtrudeGeometry(spoutShape, {
        depth: 0.11,
        bevelEnabled: true,
        bevelSegments: 3,
        steps: 1,
        bevelSize: 0.015,
        bevelThickness: 0.015,
      });
      spoutGeo.translate(0, 0, -0.055);
      spoutGeo.rotateY(-Math.PI / 2);
      const spout = new THREE.Mesh(spoutGeo, matteBlackMat);
      spout.position.set(0, 2.84, 0.04);
      group.add(spout);

      const collarRingGeo = new THREE.TorusGeometry(0.25, 0.014, 12, 40);
      const collarRing = new THREE.Mesh(collarRingGeo, glossBlackMat);
      collarRing.rotation.x = Math.PI / 2;
      collarRing.position.y = 2.18;
      group.add(collarRing);

      disposables.push(bodyGeo, baseGeo, shoulderGeo, collarGeo, stemGeo, headGeo, spoutGeo, collarRingGeo);
      break;
    }

    case 'shower-gold':
    case 'shower-classic': {
      // Gel de Douche 500g: Translucent pearlescent bottle + flip-top matte black cap
      bodyHeight = 2.85;
      const bodyGeo = new THREE.CylinderGeometry(0.62, 0.6, 2.28, 56, 1, true);
      const body = new THREE.Mesh(bodyGeo, labelMaterial);
      body.position.y = 1.16;
      body.rotation.y = labelRotationY;
      group.add(body);

      const capRimColor = product.bottleShape === 'shower-gold' ? '#e7c68b' : '#e4d6be';
      const translucentTopMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(capRimColor),
        roughness: 0.14,
        metalness: 0.05,
        clearcoat: 1,
        clearcoatRoughness: 0.12,
      });
      disposables.push(translucentTopMat);
      shellMaterials.push({ mat: translucentTopMat, baseColor: translucentTopMat.color.clone() });

      const topDiskGeo = new THREE.CylinderGeometry(0.58, 0.62, 0.14, 48);
      const topDisk = new THREE.Mesh(topDiskGeo, translucentTopMat);
      topDisk.position.y = 2.34;
      group.add(topDisk);

      const botDiskGeo = new THREE.CylinderGeometry(0.6, 0.56, 0.1, 48);
      const botDisk = new THREE.Mesh(botDiskGeo, translucentTopMat);
      botDisk.position.y = 0.05;
      group.add(botDisk);

      // Matte black flip-cap
      const flipCapGeo = new THREE.CylinderGeometry(0.24, 0.25, 0.44, 40);
      const flipCap = new THREE.Mesh(flipCapGeo, matteBlackMat);
      flipCap.position.y = 2.6;
      group.add(flipCap);

      // Gold decorative neck ring
      const ringGeo = new THREE.TorusGeometry(0.255, 0.015, 16, 48);
      const ring = new THREE.Mesh(ringGeo, goldMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 2.41;
      group.add(ring);

      disposables.push(bodyGeo, topDiskGeo, botDiskGeo, flipCapGeo, ringGeo);
      break;
    }

    case 'wood-jar': {
      // Savon Noir 250g: Matte black cylindrical jar + natural light wood grain lid
      bodyHeight = 2.0;
      const bodyGeo = new THREE.CylinderGeometry(0.76, 0.74, 1.38, 56, 1, true);
      const body = new THREE.Mesh(bodyGeo, labelMaterial);
      body.position.y = 0.72;
      body.rotation.y = labelRotationY;
      group.add(body);

      const baseGeo = new THREE.CylinderGeometry(0.74, 0.7, 0.1, 48);
      const base = new THREE.Mesh(baseGeo, matteBlackMat);
      base.position.y = 0.05;
      group.add(base);

      const woodTex = createNaturalWoodLidTexture();
      const woodMat = new THREE.MeshStandardMaterial({
        map: woodTex,
        roughness: 0.56,
        metalness: 0.02,
      });
      disposables.push(woodTex, woodMat);
      shellMaterials.push({ mat: woodMat, baseColor: woodMat.color.clone() });

      const lidGeo = new THREE.CylinderGeometry(0.79, 0.79, 0.44, 56);
      const lid = new THREE.Mesh(lidGeo, woodMat);
      lid.position.y = 1.64;
      group.add(lid);

      // Subtle bevel top of wood lid
      const lidTopGeo = new THREE.CylinderGeometry(0.75, 0.79, 0.06, 56);
      const lidTop = new THREE.Mesh(lidTopGeo, woodMat);
      lidTop.position.y = 1.88;
      group.add(lidTop);

      disposables.push(bodyGeo, baseGeo, lidGeo, lidTopGeo);
      break;
    }

    case 'black-jar': {
      // Gommage Exfoliant 220g: Matte white wide jar + glossy black lid + gold ring
      bodyHeight = 1.92;
      const bodyGeo = new THREE.CylinderGeometry(0.82, 0.8, 1.25, 56, 1, true);
      const body = new THREE.Mesh(bodyGeo, labelMaterial);
      body.position.y = 0.66;
      body.rotation.y = labelRotationY;
      group.add(body);

      const baseGeo = new THREE.CylinderGeometry(0.8, 0.76, 0.08, 48);
      const base = new THREE.Mesh(baseGeo, ivoryWhiteMat);
      base.position.y = 0.04;
      group.add(base);

      const lidGeo = new THREE.CylinderGeometry(0.85, 0.85, 0.46, 56);
      const lid = new THREE.Mesh(lidGeo, glossBlackMat);
      lid.position.y = 1.54;
      group.add(lid);

      const goldRingGeo = new THREE.TorusGeometry(0.84, 0.018, 16, 64);
      const goldRing = new THREE.Mesh(goldRingGeo, goldMat);
      goldRing.rotation.x = Math.PI / 2;
      goldRing.position.y = 1.76;
      group.add(goldRing);

      disposables.push(bodyGeo, baseGeo, lidGeo, goldRingGeo);
      break;
    }

    case 'cream-jar': {
      // Crème Anti-Acnée 100ml: Low wide translucent-white cosmetic jar + white lid with gold rim
      bodyHeight = 1.48;
      const bodyGeo = new THREE.CylinderGeometry(0.88, 0.85, 0.86, 56, 1, true);
      const body = new THREE.Mesh(bodyGeo, labelMaterial);
      body.position.y = 0.46;
      body.rotation.y = labelRotationY;
      group.add(body);

      const baseGeo = new THREE.CylinderGeometry(0.85, 0.82, 0.08, 48);
      const base = new THREE.Mesh(baseGeo, ivoryWhiteMat);
      base.position.y = 0.04;
      group.add(base);

      const lidGeo = new THREE.CylinderGeometry(0.9, 0.9, 0.42, 56);
      const lid = new THREE.Mesh(lidGeo, ivoryWhiteMat);
      lid.position.y = 1.12;
      group.add(lid);

      const goldAccentGeo = new THREE.TorusGeometry(0.895, 0.02, 16, 64);
      const goldAccent = new THREE.Mesh(goldAccentGeo, goldMat);
      goldAccent.rotation.x = Math.PI / 2;
      goldAccent.position.y = 0.91;
      group.add(goldAccent);

      disposables.push(bodyGeo, baseGeo, lidGeo, goldAccentGeo);
      break;
    }

    case 'dropper': {
      // Sérum Anti-Taches 50ml: Crystal glass bottle + gleaming metallic gold collar + black dropper bulb
      bodyHeight = 2.68;
      const bodyGeo = new THREE.CylinderGeometry(0.48, 0.48, 1.44, 56, 1, true);
      const body = new THREE.Mesh(bodyGeo, labelMaterial);
      body.position.y = 0.78;
      body.rotation.y = labelRotationY;
      group.add(body);

      const glassMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#fff9ec'),
        roughness: 0.06,
        metalness: 0.05,
        transmission: 0.72,
        thickness: 0.4,
        ior: 1.5,
        clearcoat: 1,
      });
      disposables.push(glassMat);
      shellMaterials.push({ mat: glassMat, baseColor: glassMat.color.clone() });

      const glassBaseGeo = new THREE.CylinderGeometry(0.48, 0.45, 0.14, 48);
      const glassBase = new THREE.Mesh(glassBaseGeo, glassMat);
      glassBase.position.y = 0.07;
      group.add(glassBase);

      const shoulderGeo = new THREE.SphereGeometry(0.48, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2);
      const shoulder = new THREE.Mesh(shoulderGeo, glassMat);
      shoulder.scale.y = 0.62;
      shoulder.position.y = 1.5;
      group.add(shoulder);

      // Gleaming metallic gold dropper collar + bevel ring
      const goldCollarGeo = new THREE.CylinderGeometry(0.24, 0.25, 0.36, 48);
      const goldCollar = new THREE.Mesh(goldCollarGeo, goldMat);
      goldCollar.position.y = 1.94;
      group.add(goldCollar);

      const neckRingGeo = new THREE.TorusGeometry(0.25, 0.012, 12, 40);
      const neckRing = new THREE.Mesh(neckRingGeo, goldMat);
      neckRing.rotation.x = Math.PI / 2;
      neckRing.position.y = 1.77;
      group.add(neckRing);

      // Internal glass pipette tube visible inside the serum bottle
      const pipetteGeo = new THREE.CylinderGeometry(0.035, 0.025, 1.35, 20);
      const pipette = new THREE.Mesh(pipetteGeo, glassMat);
      pipette.position.y = 0.85;
      group.add(pipette);

      // Matte black rubber pipette bulb
      const bulbStemGeo = new THREE.CylinderGeometry(0.14, 0.16, 0.28, 36);
      const bulbStem = new THREE.Mesh(bulbStemGeo, matteBlackMat);
      bulbStem.position.y = 2.24;
      group.add(bulbStem);

      const bulbTipGeo = new THREE.SphereGeometry(0.14, 32, 24);
      const bulbTip = new THREE.Mesh(bulbTipGeo, matteBlackMat);
      bulbTip.scale.y = 1.35;
      bulbTip.position.y = 2.4;
      group.add(bulbTip);

      disposables.push(bodyGeo, glassBaseGeo, shoulderGeo, goldCollarGeo, neckRingGeo, pipetteGeo, bulbStemGeo, bulbTipGeo);
      break;
    }
  }

  // Soft dark contact shadow disc directly beneath the vessel on the wooden shelf
  const shadowGeo = new THREE.CircleGeometry(0.86, 36);
  const shadowMat = new THREE.MeshBasicMaterial({
    color: 0x000000,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  });
  const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
  shadowMesh.rotation.x = -Math.PI / 2;
  shadowMesh.position.y = 0.01;
  group.add(shadowMesh);
  disposables.push(shadowGeo, shadowMat);

  let disposed = false;
  let glbTimerId: number | null = null;

  // Progressively upgrade vessel geometry to the high-detail Blender GLB export when available
  if (KNOWN_GLB_IDS.has(product.id)) {
    const startGlbLoad = () => {
      if (disposed) return;
      sharedGltfLoader.load(
        `./assets/models/${product.id}.glb`,
        (gltf) => {
          if (disposed) {
            const tempDisposables: Array<{ dispose: () => void }> = [];
            collectMeshDisposables(gltf.scene, new Set(), tempDisposables);
            tempDisposables.forEach((d) => d.dispose());
            return;
          }

          // Switch CanvasTextures to glTF top-left UV convention so Blender BodyLabel reads upright
          labelBundle.colorMap.flipY = false;
          labelBundle.colorMap.needsUpdate = true;
          labelBundle.emissiveMap.flipY = false;
          labelBundle.emissiveMap.needsUpdate = true;

          // Replace procedural fallback meshes while preserving the ground shadow disc
          const proceduralNodes = group.children.filter((c) => c !== shadowMesh);
          proceduralNodes.forEach((node) => group.remove(node));

          // Reset shellMaterials to track only the Blender GLB materials
          shellMaterials.length = 0;
          const registeredMats = new Set<THREE.Material>();

          gltf.scene.traverse((node) => {
            if (!(node instanceof THREE.Mesh)) return;
            if (node.name === 'BodyLabel') {
              node.material = labelMaterial;
              return;
            }
            const mats = Array.isArray(node.material) ? node.material : [node.material];
            mats.forEach((m) => {
              if (m instanceof THREE.MeshStandardMaterial && !registeredMats.has(m)) {
                registeredMats.add(m);
                shellMaterials.push({ mat: m, baseColor: m.color.clone() });
              }
            });
          });

          collectMeshDisposables(gltf.scene, new Set<THREE.Material>([labelMaterial]), disposables);
          group.add(gltf.scene);
        },
        undefined,
        () => {
          // Silently retain procedural mesh if GLB asset is unavailable
        }
      );
    };

    if (loadDelayMs > 0) {
      glbTimerId = window.setTimeout(startGlbLoad, loadDelayMs);
    } else {
      startGlbLoad();
    }
  }

  return {
    product,
    group,
    labelMaterial,
    shellMaterials,
    shadowMat,
    labelBundle,
    bodyHeight,
    dispose: () => {
      disposed = true;
      if (glbTimerId !== null) window.clearTimeout(glbTimerId);
      disposables.forEach((d) => d.dispose());
    },
  };
}
