# La Poupée Bantou Skin Care — Boutique 3D Afro-Moderne

Site vitrine & boutique e-commerce 3D interactif pour **La Poupée Bantou Skin Care** (soins corporels 100% naturels), inspiré par la fluidité 3D, le design sonore et l'éclairage en pénombre de CIAO Energy, réinterprété dans une identité **Afro-Moderne en verre dépoli (Glassmorphism)**.

## Fonctionnalités Clés

1. **Étagères Rotatives 3D Afro-Bantou (Three.js / WebGL)**
   - 3 étagères boutique rotatives sculptées de motifs géométriques Bantou/Kuba incrustés d'or (*Étagère Royale*, *Étagère Purification*, *Étagère Éclat*).
   - 7 soins corporels authentiques avec flacons/pots 3D distincts (flacon pompe, flacons gel douche, pot noir couvercle bois, pot gommage, pot crème anti-acnée, flacon pipette verre).
   - Rotation fluide à la souris, au tactile, aux flèches ou via la barre de défilement dorée.
2. **Effet Pénombre & Éclairage de la Composition**
   - Cliquer sur un produit au centre (ou sur « Inspecter la composition ») plonge le reste de la boutique et du flacon dans la **pénombre**, fait pivoter le flacon à 180° et **illumine individuellement chaque actif de la composition** synchronisé avec les 4 boutons circulaires à droite.
3. **Design Sonore Interactif (`SON ON / OFF`)**
   - Synthèse Web Audio API sans fichier externe : ambiance spa afro-moderne douce, tic tactile boisé lors de la rotation des étagères, souffle cinématique lors du zoom pénombre et carillons subtils.
4. **Courtes Vidéos Auto-Déclenchées au Scroll**
   - Section « À la une » équipée de vraies vidéos MP4 H.264 pilotées par `IntersectionObserver` (lecture automatique au défilement, pause hors écran).
5. **Commande Multicanale**
   - **WhatsApp** direct pré-rempli vers `+237 686059382`
   - **E-mail** configurable dans l'Admin (`commandes@lapoupeebantou.com`)
   - **Réseaux Sociaux** (TikTok, Instagram, YouTube, LinkedIn, Facebook) avec copie automatique du récapitulatif de commande.
6. **Studio Administrateur Intégré (`Admin` ou `#admin`)**
   - Code par défaut : `bantou2026` (modifiable dans les paramètres)
   - Ajout / modification / suppression des produits corporels (type, prix, étagère 3D, forme 3D, image, 4 actifs de composition) synchronisés en direct sur la scène 3D.
   - Gestion des **Promotions & Bandeau Défilant** (pré-réglage 1-clic **Black Friday -30%**, compte à rebours, code promo, remise globale).
   - Configuration WhatsApp, E-mail, liens réseaux sociaux, export JSON, historique des commandes et modération des avis.
7. **Mode Sombre / Clair + Bilingue FR / EN + Avis Clients + FAQ**

## Lancement & Déploiement Web

```bash
# Développement local
npm install
npm run dev

# Build de production prêt à déployer (génère le dossier dist/)
npm run build
```

### Déploiement 1-clic sur hébergeur web
- **Vercel / Netlify / Cloudflare Pages** : importez le projet (`vercel.json` et `netlify.toml` sont déjà inclus). Build command : `npm run build`, Output directory : `dist`.
- **Hébergement mutualisé (cPanel / Apache / Hostinger / o2switch)** : uploadez simplement le contenu du dossier `dist/` dans `public_html/` (le fichier `.htaccess` est déjà inclus).
