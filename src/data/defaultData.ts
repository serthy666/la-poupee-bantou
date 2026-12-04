import type {
  BoutiqueShelf,
  FaqItem,
  Product,
  PromoBannerConfig,
  ReviewItem,
  StoreSettings,
  VideoReel,
} from '../types';

export const BOUTIQUE_SHELVES: BoutiqueShelf[] = [
  {
    id: 'shelf-signature',
    number: '01',
    title: {
      fr: 'Étagère Royale — Toute la Gamme Corporelle',
      en: 'Royal Shelf — Complete Body Care Line',
    },
    subtitle: {
      fr: 'Galerie 360° • 7 Soins Corporels Authentiques',
      en: '360° Gallery • 7 Authentic Body Care Rituals',
    },
    description: {
      fr: 'Faites pivoter notre étagère circulaire en bois sculpté Bantou. Cliquez sur un flacon pour révéler sa composition dans la pénombre.',
      en: 'Spin our carved Bantu wooden rotary shelf. Click any bottle to illuminate its active composition in dramatic penumbra.',
    },
    woodTone: 'teak',
    accentColor: '#D4AF37',
  },
  {
    id: 'shelf-cleanse',
    number: '02',
    title: {
      fr: 'Étagère Purification — Douche, Savon Noir & Gommage',
      en: 'Purification Shelf — Shower, Black Soap & Scrub',
    },
    subtitle: {
      fr: 'Nettoyage Profond & Exfoliation Douce',
      en: 'Deep Cleansing & Gentle Exfoliation',
    },
    description: {
      fr: 'Gels de douche nacrés, savon noir traditionnel enrichi et gommage exfoliant pour préparer la peau à recevoir ses soins.',
      en: 'Pearlescent shower gels, enriched African black soap, and botanical body scrub to prep your skin.',
    },
    woodTone: 'ebony',
    accentColor: '#C86D44',
  },
  {
    id: 'shelf-glow',
    number: '03',
    title: {
      fr: 'Étagère Éclat — Hydratation & Soins Ciblés Corps',
      en: 'Radiance Shelf — Hydration & Targeted Body Care',
    },
    subtitle: {
      fr: 'Lait Hydratant, Sérum Anti-Taches & Crème Anti-Acnée',
      en: 'Moisturizing Milk, Dark-Spot Serum & Anti-Acne Cream',
    },
    description: {
      fr: 'Formules concentrées aux actifs botaniques africains et dermatologiques pour unifier, réparer et sublimer chaque carnation.',
      en: 'Concentrated African botanical & dermatological formulas to unify, repair, and elevate every skin tone.',
    },
    woodTone: 'mahogany',
    accentColor: '#E5BC54',
  },
];

export const DEFAULT_PRODUCTS: Product[] = [
  {
    id: 'lait-hydratant-250',
    sku: 'LPB-LH-250',
    name: {
      fr: 'Lait Hydratant Corps',
      en: 'Moisturizing Body Milk',
    },
    shortName: {
      fr: 'LAIT HYDRATANT',
      en: 'BODY MILK',
    },
    tagline: {
      fr: 'Velours de karité & éclat satiné 48h',
      en: 'Raw shea velvet & 48h satin radiance',
    },
    description: {
      fr: 'Un lait corporel soyeux enrichi en beurre de karité brut et huile de baobab pressée à froid. Hydrate intensément, assouplit et illumine le grain de peau sans aucun film gras.',
      en: 'A silky body milk enriched with raw shea butter and cold-pressed baobab oil. Deeply hydrates, softens, and illuminates your skin with zero greasy residue.',
    },
    usage: {
      fr: 'Appliquer généreusement matin et soir sur l’ensemble du corps propre par mouvements circulaires ascendants.',
      en: 'Apply generously morning and evening over clean body skin using upward circular motions.',
    },
    volume: '250 ml',
    category: 'hydratation',
    shelfId: 'shelf-glow',
    bottleShape: 'pump',
    priceXaf: 12500,
    discountPercent: 0,
    image: './assets/images/lait-hydratant.jpg',
    accentColor: '#D4AF37',
    secondaryColor: '#F5E7C6',
    labelStyle: 'ivory-gold',
    inStock: true,
    featured: true,
    composition: [
      {
        id: 'lh-1',
        icon: 'leaf',
        badge: { fr: 'BEURRE DE KARITÉ BRUT', en: 'RAW SHEA BUTTER' },
        title: { fr: 'NUTRITION 48H', en: '48H DEEP NOURISHMENT' },
        subtitle: { fr: 'Vitamines A, D, E & F', en: 'Vitamins A, D, E & F' },
        description: {
          fr: 'Récolté artisanalement, notre karité non raffiné restaure la barrière lipidique des peaux sèches à très sèches et laisse un toucher velours immédiat.',
          en: 'Artisanally harvested unrefined shea restores the lipid barrier of dry skin and delivers an instant velvet finish.',
        },
        highlightColor: '#F5D276',
      },
      {
        id: 'lh-2',
        icon: 'droplet',
        badge: { fr: 'HUILE DE BAOBAB BIO', en: 'ORGANIC BAOBAB OIL' },
        title: { fr: 'ÉCLAT SATINÉ', en: 'SATIN RADIANCE' },
        subtitle: { fr: 'Omégas 3, 6 & 9 pressés à froid', en: 'Cold-pressed Omega 3, 6 & 9' },
        description: {
          fr: 'L’or liquide des savanes africaines améliore l’élasticité cutanée, prévient le dessèchement et réveille la luminosité naturelle de votre carnation.',
          en: 'Liquid gold from African savannas boosts elasticity, prevents dryness, and awakens your natural luminosity.',
        },
        highlightColor: '#E7B14A',
      },
      {
        id: 'lh-3',
        icon: 'sparkles',
        badge: { fr: 'GLYCÉRINE VÉGÉTALE & VIT. E', en: 'BOTANICAL GLYCERIN & VIT. E' },
        title: { fr: 'HYDRATATION CONTINUE', en: 'CONTINUOUS HYDRATION' },
        subtitle: { fr: 'Bouclier antioxydant', en: 'Antioxidant shield' },
        description: {
          fr: 'Capte et retient l’hydratation au cœur de l’épiderme tout en protégeant le corps contre les agressions climatiques et la perte d’eau.',
          en: 'Locks moisture deep inside the epidermis while shielding body skin from environmental stress and dehydration.',
        },
        highlightColor: '#DFB968',
      },
      {
        id: 'lh-4',
        icon: 'shield',
        badge: { fr: 'SANS HYDROQUINONE • SANS PARABÈNES', en: 'HYDROQUINONE & PARABEN FREE' },
        title: { fr: 'TOLÉRANCE ABSOLUE', en: 'PURE SKIN RESPECT' },
        subtitle: { fr: 'Respecte toutes les carnations', en: 'Respects every skin tone' },
        description: {
          fr: 'Formule clean testée pour sublimer la beauté naturelle de la peau sans jamais la dépigmenter ni l’agresser au quotidien.',
          en: 'Clean daily formula crafted to elevate natural skin beauty without ever bleaching or irritating.',
        },
        highlightColor: '#C8A24A',
      },
    ],
  },
  {
    id: 'gel-douche-or-500',
    sku: 'LPB-GD-500G',
    name: {
      fr: 'Gel de Douche — Édition Or',
      en: 'Shower Gel — Gold Edition',
    },
    shortName: {
      fr: 'GEL DE DOUCHE OR',
      en: 'GOLD SHOWER GEL',
    },
    tagline: {
      fr: 'Nectar lavant nacré au miel & curcuma',
      en: 'Pearlescent honey & turmeric cleansing nectar',
    },
    description: {
      fr: 'Un gel douche corporel luxueux à la mousse fine et dorée. Nettoie délicatement tout en réveillant l’éclat naturel de la peau grâce au miel, curcuma et huiles végétales.',
      en: 'A luxurious golden-pearlescent body wash. Gently cleanses while illuminating natural skin tone with honey, turmeric, and botanical oils.',
    },
    usage: {
      fr: 'Faire mousser sur peau humide avec un gant doux, masser délicatement le corps puis rincer à l’eau tiède.',
      en: 'Lather onto damp skin with a soft washcloth, gently massage over the body, then rinse with warm water.',
    },
    volume: '500 g',
    category: 'nettoyage',
    shelfId: 'shelf-cleanse',
    bottleShape: 'shower-gold',
    priceXaf: 9500,
    discountPercent: 0,
    image: './assets/images/gel-douche-or.jpg',
    accentColor: '#E0A83E',
    secondaryColor: '#3A2612',
    labelStyle: 'amber-gold',
    inStock: true,
    featured: true,
    composition: [
      {
        id: 'gdo-1',
        icon: 'droplet',
        badge: { fr: 'BASE LAVANTE COCO DOUCE', en: 'GENTLE COCONUT CLEANSER' },
        title: { fr: 'SANS SULFATES AGRESSIFS', en: 'SULFATE-FREE LATHER' },
        subtitle: { fr: 'Mousse onctueuse & pH neutre', en: 'Creamy foam & neutral pH' },
        description: {
          fr: 'Nettoie parfaitement les impuretés quotidiennes du corps sans jamais décaper le film hydrolipidique naturel de la peau.',
          en: 'Thoroughly removes daily impurities without stripping the skin’s natural protective hydrolipidic barrier.',
        },
        highlightColor: '#F2C763',
      },
      {
        id: 'gdo-2',
        icon: 'sparkles',
        badge: { fr: 'MIEL DORÉ & CURCUMA', en: 'GOLDEN HONEY & TURMERIC' },
        title: { fr: 'ÉCLAT DÈS LA DOUCHE', en: 'INSTANT SHOWER GLOW' },
        subtitle: { fr: 'Complexe unifiant naturel', en: 'Natural tone-unifying blend' },
        description: {
          fr: 'Allie la douceur réparatrice du miel pur aux vertus illuminatrices du curcuma pour une peau radieuse et homogène.',
          en: 'Combines soothing pure honey with brightening turmeric root for radiant, even-toned body skin.',
        },
        highlightColor: '#E6A732',
      },
      {
        id: 'gdo-3',
        icon: 'leaf',
        badge: { fr: 'KARITÉ LIQUIDE & ARGAN', en: 'LIQUID SHEA & ARGAN' },
        title: { fr: 'FINI SOYEUX', en: 'SILKY AFTER-FEEL' },
        subtitle: { fr: 'Anti-tiraillement post-douche', en: 'Zero post-shower tightness' },
        description: {
          fr: 'Laisse un voile satiné protecteur qui maintient la souplesse du corps même sous une eau calcaire.',
          en: 'Leaves a satin protective veil keeping body skin supple and comfortable even in hard water.',
        },
        highlightColor: '#D8A24A',
      },
      {
        id: 'gdo-4',
        icon: 'shield',
        badge: { fr: 'PRO-VITAMINE B5 (PANTHÉNOL)', en: 'PRO-VITAMIN B5 (PANTHENOL)' },
        title: { fr: 'CONFORT QUOTIDIEN', en: 'DAILY SOOTHING CARE' },
        subtitle: { fr: 'Adapté aux peaux sensibles', en: 'Ideal for sensitive skin' },
        description: {
          fr: 'Apaise immédiatement les zones sensibles et enveloppe le corps d’un sillage chaud ambré d’une grande finesse.',
          en: 'Instantly calms delicate areas while enveloping your body in a warm, refined amber fragrance.',
        },
        highlightColor: '#C58F32',
      },
    ],
  },
  {
    id: 'savon-noir-250',
    sku: 'LPB-SN-250',
    name: {
      fr: 'Savon Noir Traditionnel Enrichi',
      en: 'Enriched African Black Soap',
    },
    shortName: {
      fr: 'SAVON NOIR',
      en: 'BLACK SOAP',
    },
    tagline: {
      fr: 'Purification ancestrale au lait, vitamines & bave d’escargot',
      en: 'Ancestral purification with milk, vitamins & snail mucin powder',
    },
    description: {
      fr: 'Notre célèbre pâte de savon noir artisanal logée dans son écrin noir mat à couvercle en bois naturel. Enrichi au lait, vitamines et poudre de bave d’escargot pour un corps purifié, lisse et éclatant.',
      en: 'Our signature artisanal black soap paste housed in matte obsidian with a natural wood lid. Enriched with milk, vitamins, and snail mucin powder for purified, smooth, radiant body skin.',
    },
    usage: {
      fr: 'Prélever une noisette, appliquer sur peau humide 2 à 3 minutes en masque corporel doux puis masser au gant kessa et rincer.',
      en: 'Take a small amount, leave on damp body skin for 2–3 minutes as a purifying veil, massage gently and rinse.',
    },
    volume: '250 g',
    category: 'nettoyage',
    shelfId: 'shelf-cleanse',
    bottleShape: 'wood-jar',
    priceXaf: 11000,
    discountPercent: 0,
    image: './assets/images/savon-noir.jpg',
    accentColor: '#C98A54',
    secondaryColor: '#171412',
    labelStyle: 'ebony-white',
    inStock: true,
    featured: true,
    composition: [
      {
        id: 'sn-1',
        icon: 'leaf',
        badge: { fr: 'SAVON NOIR ARTISANAL', en: 'ARTISANAL BLACK SOAP' },
        title: { fr: 'DÉTOX ANCESTRALE', en: 'ANCESTRAL DETOX' },
        subtitle: { fr: 'Cendres de cacao & palme vierge', en: 'Cocoa pod ash & virgin palm' },
        description: {
          fr: 'Désincruste les pores en profondeur, élimine les cellules mortes et purifie les zones sujettes aux imperfections corporelles.',
          en: 'Deeply clears pores, sweeps away dead cells, and purifies body areas prone to blemishes.',
        },
        highlightColor: '#E8C089',
      },
      {
        id: 'sn-2',
        icon: 'sparkles',
        badge: { fr: 'POUDRE DE BAVE D’ESCARGOT', en: 'SNAIL MUCIN POWDER' },
        title: { fr: 'RÉGÉNÉRATION & LISSEUR', en: 'SKIN RENEWAL' },
        subtitle: { fr: 'Allantoïne & collagène naturels', en: 'Natural allantoin & collagen' },
        description: {
          fr: 'Aide visiblement à affiner le grain de peau, atténuer les marques corporelles et restaurer l’uniformité cutanée.',
          en: 'Visibly refines skin texture, helps fade body marks, and restores smooth, even tone.',
        },
        highlightColor: '#D4A36A',
      },
      {
        id: 'sn-3',
        icon: 'droplet',
        badge: { fr: 'LAIT CONCENTRÉ & VITAMINES', en: 'CONCENTRATED MILK & VITAMINS' },
        title: { fr: 'DOUCEUR LACTO-VITAMINÉE', en: 'VITAMIN MILK SOFTNESS' },
        subtitle: { fr: 'Complexe Vitamines A, C & E', en: 'Vitamins A, C & E complex' },
        description: {
          fr: 'Adoucit l’action purifiante du savon noir, illumine le teint corporel et nourrit l’épiderme dès le rinçage.',
          en: 'Cushions the purifying action of black soap, brightens body tone, and nourishes right from the rinse.',
        },
        highlightColor: '#F3DCAC',
      },
      {
        id: 'sn-4',
        icon: 'shield',
        badge: { fr: 'BEURRE DE KARITÉ & COCO', en: 'SHEA BUTTER & COCONUT' },
        title: { fr: 'CONFORT VELOUTÉ', en: 'VELVET COMFORT' },
        subtitle: { fr: 'Sans effet asséchant', en: 'Non-drying botanical balance' },
        description: {
          fr: 'Préserve le film protecteur naturel pour une sensation de peau propre, souple et lumineuse après chaque rituel.',
          en: 'Preserves natural hydration so your skin feels deeply clean, supple, and luminous after every ritual.',
        },
        highlightColor: '#C58A4A',
      },
    ],
  },
  {
    id: 'serum-anti-taches-50',
    sku: 'LPB-SAT-50',
    name: {
      fr: 'Sérum Anti-Taches Corporel',
      en: 'Dark-Spot Correcting Body Serum',
    },
    shortName: {
      fr: 'SÉRUM ANTI-TACHES',
      en: 'DARK-SPOT SERUM',
    },
    tagline: {
      fr: 'Élixir cristallin correcteur d’hyperpigmentation',
      en: 'Crystal elixir for targeted hyperpigmentation',
    },
    description: {
      fr: 'Un sérum concentré en flacon pipette verre cristal conçu pour corriger les taches brunes corporelles, cicatrices et zones sombres (coudes, genoux, décolleté) tout en respectant votre carnation.',
      en: 'A concentrated crystal-dropper serum formulated to fade body dark spots, marks, and shadowed areas (elbows, knees, décolleté) while respecting your natural complexion.',
    },
    usage: {
      fr: 'Déposer quelques gouttes matin et soir directement sur les zones ciblées propres ou mélanger dans le creux de la main avec votre Lait Hydratant.',
      en: 'Apply a few drops morning and night directly on targeted clean areas or blend in your palm with our Body Milk.',
    },
    volume: '50 ml',
    category: 'soins-cibles',
    shelfId: 'shelf-glow',
    bottleShape: 'dropper',
    priceXaf: 14500,
    discountPercent: 0,
    image: './assets/images/serum-anti-taches.jpg',
    accentColor: '#E5BE52',
    secondaryColor: '#1E1A14',
    labelStyle: 'crystal-gold',
    inStock: true,
    featured: true,
    composition: [
      {
        id: 'sat-1',
        icon: 'sparkles',
        badge: { fr: 'NIACINAMIDE HAUTE PURETÉ', en: 'HIGH-PURITY NIACINAMIDE' },
        title: { fr: 'ACTION ANTI-TACHES', en: 'DARK-SPOT CORRECTION' },
        subtitle: { fr: 'Vitamine B3 dosée à 5%', en: '5% Vitamin B3 precision' },
        description: {
          fr: 'Freine le transfert excessif de mélanine vers la surface pour estomper visiblement les taches sombres et unifier le corps.',
          en: 'Moderates excess melanin transfer to visibly fade dark spots and create an even, glowing body tone.',
        },
        highlightColor: '#F7D774',
      },
      {
        id: 'sat-2',
        icon: 'leaf',
        badge: { fr: 'EXT. DE BUSSEROLE & RÉGLISSE', en: 'BEARBERRY & LICORICE ROOT' },
        title: { fr: 'CLARTÉ BOTANIQUE', en: 'BOTANICAL CLARITY' },
        subtitle: { fr: 'Phyto-actifs éclaircissants doux', en: 'Gentle phyto-brighteners' },
        description: {
          fr: 'Synergie d’extraits végétaux reconnus pour raviver la transparence et la fraîcheur du teint sans décaper la peau.',
          en: 'Synergistic botanical extracts renowned for restoring clarity and freshness without harshness.',
        },
        highlightColor: '#E1B148',
      },
      {
        id: 'sat-3',
        icon: 'droplet',
        badge: { fr: 'ACIDE HYALURONIQUE & VIT. C', en: 'HYALURONIC ACID & VIT. C' },
        title: { fr: 'ÉCLAT REPULPANT', en: 'PLUMPING LUMINESCENCE' },
        subtitle: { fr: 'Absorption cristalline instantanée', en: 'Instant weightless absorption' },
        description: {
          fr: 'Hydrate en finesse et illumine les zones ternes grâce à une vitamine C stabilisée haute tolérance.',
          en: 'Delivers weightless hydration while awakening dull zones with stabilized high-tolerance Vitamin C.',
        },
        highlightColor: '#F0CC6F',
      },
      {
        id: 'sat-4',
        icon: 'shield',
        badge: { fr: 'ZÉRO CORTICOÏDES • ZÉRO MERCURE', en: 'STEROID & MERCURY FREE' },
        title: { fr: 'SÉCURITÉ DERMATOLOGIQUE', en: 'DERMATOLOGICAL SAFETY' },
        subtitle: { fr: 'Formule transparente & contrôlée', en: 'Transparent controlled formula' },
        description: {
          fr: 'Conçu pour une utilisation sûre et régulière sur le long terme, sans effet rebond ni fragilisation de l’épiderme.',
          en: 'Engineered for safe, consistent long-term care without rebound pigmentation or skin thinning.',
        },
        highlightColor: '#CCA03D',
      },
    ],
  },
  {
    id: 'gommage-exfoliant-220',
    sku: 'LPB-GE-220',
    name: {
      fr: 'Gommage Exfoliant Corps',
      en: 'Exfoliating Body Scrub',
    },
    shortName: {
      fr: 'GOMMAGE EXFOLIANT',
      en: 'BODY SCRUB',
    },
    tagline: {
      fr: 'Lissage soyeux aux cristaux naturels & huiles précieuses',
      en: 'Silky resurfacing with natural crystals & precious oils',
    },
    description: {
      fr: 'Un gommage corporel fondant qui désincruste délicatement, affine le grain de peau et prévient les poils incarnés. Laisse un fini soyeux et prépare le corps à absorber parfaitement vos soins.',
      en: 'A melting body scrub that gently polishes, refines skin texture, and helps prevent ingrown hairs. Leaves a silky veil that maximizes absorption of your moisturizer.',
    },
    usage: {
      fr: 'Utiliser 1 à 2 fois par semaine sur peau humide en massant par mouvements circulaires, en insistant sur les coudes, genoux et jambes, puis rincer.',
      en: 'Use 1–2 times weekly on damp skin using circular massages, focusing on elbows, knees, and legs, then rinse.',
    },
    volume: '220 g',
    category: 'exfoliation',
    shelfId: 'shelf-cleanse',
    bottleShape: 'black-jar',
    priceXaf: 10500,
    discountPercent: 0,
    image: './assets/images/gommage-exfoliant.jpg',
    accentColor: '#D19A45',
    secondaryColor: '#F3ECE0',
    labelStyle: 'ivory-gold',
    inStock: true,
    featured: true,
    composition: [
      {
        id: 'ge-1',
        icon: 'sparkles',
        badge: { fr: 'CRISTAUX DE SUCRE & NOYAUX FINS', en: 'BROWN SUGAR & FINE KERNELS' },
        title: { fr: 'EXFOLIATION PRÉCISE', en: 'PRECISION POLISHING' },
        subtitle: { fr: 'Grain calibré non abrasif', en: 'Calibrated gentle micro-grains' },
        description: {
          fr: 'Élimine les cellules mortes et les rugosités tout en fondant progressivement au contact de l’eau chaude.',
          en: 'Sweeps away dead skin cells and rough patches while melting smoothly on contact with warm water.',
        },
        highlightColor: '#EAC065',
      },
      {
        id: 'ge-2',
        icon: 'droplet',
        badge: { fr: 'HUILE D’AMANDE & JOJOBA', en: 'SWEET ALMOND & JOJOBA' },
        title: { fr: 'VOILE NOURRISSANT', en: 'NOURISHING SILK VEIL' },
        subtitle: { fr: 'Douceur peau de bébé', en: 'Instant baby-soft touch' },
        description: {
          fr: 'Enrobe chaque grain d’exfoliation dans un bain d’huiles végétales pour polir le corps sans jamais l’irriter.',
          en: 'Cushions every exfoliating crystal in plant oils so skin feels deeply conditioned rather than stripped.',
        },
        highlightColor: '#D69E49',
      },
      {
        id: 'ge-3',
        icon: 'leaf',
        badge: { fr: 'EXTRAIT DE PAPAYE & CURCUMA', en: 'PAPAYA & TURMERIC EXTRACT' },
        title: { fr: 'RENOUVELLEMENT ÉCLAT', en: 'RADIANCE RENEWAL' },
        subtitle: { fr: 'Enzymes fruitées naturelles', en: 'Natural fruit enzymes' },
        description: {
          fr: 'Double action mécanique et enzymatique pour dégriser immédiatement les jambes, les bras et le buste.',
          en: 'Dual mechanical and enzymatic action to immediately brighten legs, arms, and décolleté.',
        },
        highlightColor: '#E3A947',
      },
      {
        id: 'ge-4',
        icon: 'shield',
        badge: { fr: 'VITAMINE E ANTIOXYDANTE', en: 'ANTIOXIDANT VITAMIN E' },
        title: { fr: 'ANTI-POILS INCARNÉS', en: 'SMOOTH & EVEN TEXTURE' },
        subtitle: { fr: 'Prépare idéalement l’épilation', en: 'Ideal pre-shave body ritual' },
        description: {
          fr: 'Libère les follicules, lisse l’aspect « peau de fraise » et optimise la pénétration du Lait Hydratant Bantou.',
          en: 'Unclogs follicles, smooths textured bumps, and boosts absorption of your Bantou Body Milk.',
        },
        highlightColor: '#BE893A',
      },
    ],
  },
  {
    id: 'creme-anti-acnee-100',
    sku: 'LPB-CAA-100',
    name: {
      fr: 'Crème Anti-Acnée Corps & Zones Sensibles',
      en: 'Anti-Acne Body & Targeted Cream',
    },
    shortName: {
      fr: 'CRÈME ANTI-ACNÉE',
      en: 'ANTI-ACNE CREAM',
    },
    tagline: {
      fr: 'Acide azélaïque, niacinamide, panthénol, zinc & jojoba',
      en: 'Azelaic acid, niacinamide, panthenol, zinc & jojoba oil',
    },
    description: {
      fr: 'Soin correcteur ciblé haute performance pour purifier les imperfections corporelles (dos, épaules, buste et zones sensibles), calmer les rougeurs et lisser les marques résiduelles.',
      en: 'High-performance targeted cream to clarify body blemishes (back, shoulders, chest & delicate zones), calm redness, and smooth post-blemish marks.',
    },
    usage: {
      fr: 'Appliquer tous les soirs sur une peau propre jusqu’à absorption totale de la crème.',
      en: 'Apply every evening onto clean skin until completely absorbed.',
    },
    volume: '100 ml',
    category: 'soins-cibles',
    shelfId: 'shelf-glow',
    bottleShape: 'cream-jar',
    priceXaf: 13000,
    discountPercent: 0,
    image: './assets/images/creme-anti-acnee.jpg',
    accentColor: '#C99B3B',
    secondaryColor: '#FBF7F0',
    labelStyle: 'ivory-gold',
    inStock: true,
    featured: false,
    composition: [
      {
        id: 'caa-1',
        icon: 'sparkles',
        badge: { fr: 'ACIDE AZÉLAÏQUE PUR', en: 'PURE AZELAIC ACID' },
        title: { fr: 'ACTION ANTI-IMPERFECTIONS', en: 'CLARIFYING ACTION' },
        subtitle: { fr: 'Purifie les pores obstrués', en: 'Unclogs congested pores' },
        description: {
          fr: 'Actif dermatologique de référence qui cible les boutons du dos, des épaules et du buste tout en calmant visiblement l’inflammation.',
          en: 'Gold-standard dermatological active targeting back, shoulder, and chest blemishes while visibly calming inflammation.',
        },
        highlightColor: '#EBC258',
      },
      {
        id: 'caa-2',
        icon: 'shield',
        badge: { fr: 'ACIDE NIACINAMIDE', en: 'NIACINAMIDE ACID' },
        title: { fr: 'SÉBORÉGULATEUR & MARQUES', en: 'SEBUM & MARK CONTROL' },
        subtitle: { fr: 'Atténue les taches post-acné', en: 'Fades post-blemish marks' },
        description: {
          fr: 'Régule l’excès de sébum, resserre visiblement l’aspect des pores et empêche l’apparition des marques sombres résiduelles.',
          en: 'Balances excess sebum, visibly refines pores, and helps prevent stubborn dark post-blemish marks.',
        },
        highlightColor: '#D9AC4A',
      },
      {
        id: 'caa-3',
        icon: 'droplet',
        badge: { fr: 'PANTHÉNOL & ZINC', en: 'PANTHENOL & ZINC' },
        title: { fr: 'RÉPARATION & ASSAINISSEMENT', en: 'SOOTHE & PURIFY' },
        subtitle: { fr: 'Duo apaisant anti-bactérien', en: 'Soothing purifying duo' },
        description: {
          fr: 'Le Zinc assainit les zones réactives tandis que le Panthénol (Pro-vitamine B5) répare la barrière cutanée sans dessécher.',
          en: 'Zinc purifies reactive areas while Panthenol (Pro-vitamin B5) repairs the skin barrier without dryness.',
        },
        highlightColor: '#F3D27A',
      },
      {
        id: 'caa-4',
        icon: 'leaf',
        badge: { fr: 'HUILE DE GRAINES DE JOJOBA', en: 'JOJOBA SEED OIL' },
        title: { fr: 'ÉQUILIBRE NON COMÉDOGÈNE', en: 'NON-COMEDOGENIC BALANCE' },
        subtitle: { fr: 'Aqua + Huile de Jojoba pure', en: 'Aqua + Pure Jojoba Oil' },
        description: {
          fr: 'Biomimétique du sébum humain, l’huile de jojoba hydrate finement sans boucher les pores pour une absorption totale chaque soir.',
          en: 'Biomimetic to natural skin lipids, jojoba oil hydrates cleanly without clogging pores for complete nightly absorption.',
        },
        highlightColor: '#C59A3E',
      },
    ],
  },
  {
    id: 'gel-douche-classique-500',
    sku: 'LPB-GDC-500',
    name: {
      fr: 'Gel de Douche — Classique Noir & Or',
      en: 'Shower Gel — Classic Noir & Gold',
    },
    shortName: {
      fr: 'GEL DOUCHE CLASSIQUE',
      en: 'CLASSIC SHOWER GEL',
    },
    tagline: {
      fr: 'Fraîcheur botanique nacrée & rituel quotidien',
      en: 'Pearlescent botanical freshness & daily ritual',
    },
    description: {
      fr: 'La formule emblématique La Poupée Bantou habillée de motifs géométriques noirs ancestraux. Un gel lavant nacré ultra-doux au lait d’avoine et notes boisées pour toute la famille.',
      en: 'The iconic La Poupée Bantou formula dressed in bold ancestral black geometric motifs. An ultra-gentle pearlescent wash with oat milk and warm woody notes.',
    },
    usage: {
      fr: 'Appliquer quotidiennement sous la douche sur peau humide, émulsionner délicatement puis rincer abondamment.',
      en: 'Apply daily in the shower onto damp skin, work into a creamy lather, and rinse thoroughly.',
    },
    volume: '500 g',
    category: 'nettoyage',
    shelfId: 'shelf-cleanse',
    bottleShape: 'shower-classic',
    priceXaf: 8500,
    discountPercent: 0,
    image: './assets/images/gel-douche-classique.jpg',
    accentColor: '#C59B5F',
    secondaryColor: '#1A1613',
    labelStyle: 'cream-noir',
    inStock: true,
    featured: false,
    composition: [
      {
        id: 'gdc-1',
        icon: 'leaf',
        badge: { fr: 'COMPLEXE BOTANIQUE BANTOU', en: 'BANTU BOTANICAL COMPLEX' },
        title: { fr: 'FRAÎCHEUR REVITALISANTE', en: 'REVITALIZING FRESHNESS' },
        subtitle: { fr: 'Extraits végétaux purifiants', en: 'Purifying botanical extracts' },
        description: {
          fr: 'Réveille le corps dès le matin et libère la peau des impuretés tout en respectant son équilibre naturel.',
          en: 'Awakens body skin every morning and washes away impurities while respecting its natural balance.',
        },
        highlightColor: '#E6C285',
      },
      {
        id: 'gdc-2',
        icon: 'droplet',
        badge: { fr: 'LAIT D’AVOINE & GLYCÉRINE', en: 'OAT MILK & GLYCERIN' },
        title: { fr: 'DOUCEUR ENVELOPPANTE', en: 'ENVELOPING SOFTNESS' },
        subtitle: { fr: 'Texture nacrée ultra-confort', en: 'Ultra-comfort pearlescent texture' },
        description: {
          fr: 'Dépose un voile apaisant qui préserve la souplesse de la peau et prévient les sensations de peau sèche.',
          en: 'Leaves a soothing veil that preserves skin suppleness and prevents dry skin sensations.',
        },
        highlightColor: '#D6AE72',
      },
      {
        id: 'gdc-3',
        icon: 'sparkles',
        badge: { fr: 'NOTES YLANG & BOIS CHAUD', en: 'YLANG & WARM WOOD NOTES' },
        title: { fr: 'SILLAGE SIGNATURE', en: 'SIGNATURE SCENT' },
        subtitle: { fr: 'Parfum délicat longue tenue', en: 'Delicate lasting fragrance' },
        description: {
          fr: 'Transforme votre douche en véritable rituel spa afro-moderne aux effluves subtils et élégants.',
          en: 'Transforms your daily shower into a refined Afro-modern spa ritual with warm, elegant notes.',
        },
        highlightColor: '#C99B58',
      },
      {
        id: 'gdc-4',
        icon: 'shield',
        badge: { fr: 'PH PHYSIOLOGIQUE NEUTRE', en: 'SKIN-NEUTRAL PH' },
        title: { fr: 'USAGE FAMILIAL', en: 'DAILY FAMILY CARE' },
        subtitle: { fr: 'Format généreux 500 g', en: 'Generous 500g bottle' },
        description: {
          fr: 'Douceur quotidienne haute tolérance conçue pour nettoyer et sublimer tous les types de peaux matin et soir.',
          en: 'High-tolerance daily gentleness designed to cleanse and care for all skin types morning and night.',
        },
        highlightColor: '#B5894B',
      },
    ],
  },
];

export const DEFAULT_VIDEO_REELS: VideoReel[] = [
  {
    id: 'reel-1',
    productId: 'lait-hydratant-250',
    title: { fr: 'Lait Hydratant — L’Éclat Velouté', en: 'Body Milk — Velvet Glow' },
    caption: {
      fr: 'Karité brut & huile de baobab : 48h d’hydratation soyeuse sans film gras.',
      en: 'Raw shea & baobab oil: 48h silky hydration with zero greasy residue.',
    },
    badge: { fr: 'À LA UNE • BEST-SELLER', en: 'FEATURED • BESTSELLER' },
    videoUrl: './assets/videos/reel-lait-hydratant.mp4',
    posterUrl: './assets/images/lait-hydratant.jpg',
    duration: '0:05',
  },
  {
    id: 'reel-2',
    productId: 'savon-noir-250',
    title: { fr: 'Savon Noir — Rituel Ancestral', en: 'Black Soap — Ancestral Ritual' },
    caption: {
      fr: 'Enrichi au lait, vitamines & poudre de bave d’escargot dans son pot en bois.',
      en: 'Enriched with milk, vitamins & snail mucin powder in its wood-lid jar.',
    },
    badge: { fr: 'RITUEL PURIFIANT', en: 'PURIFYING RITUAL' },
    videoUrl: './assets/videos/reel-savon-noir.mp4',
    posterUrl: './assets/images/savon-noir.jpg',
    duration: '0:05',
  },
  {
    id: 'reel-3',
    productId: 'serum-anti-taches-50',
    title: { fr: 'Sérum Anti-Taches — Pureté Concentrée', en: 'Dark-Spot Serum — Pure Elixir' },
    caption: {
      fr: 'Niacinamide 5% & extraits botaniques pour unifier durablement votre peau.',
      en: '5% Niacinamide & botanical extracts to unify and illuminate your body tone.',
    },
    badge: { fr: 'SOIN CIBLÉ', en: 'TARGETED CARE' },
    videoUrl: './assets/videos/reel-serum-anti-taches.mp4',
    posterUrl: './assets/images/serum-anti-taches.jpg',
    duration: '0:05',
  },
  {
    id: 'reel-4',
    productId: 'gommage-exfoliant-220',
    title: { fr: 'Gommage Exfoliant — Peau de Satin', en: 'Body Scrub — Satin Polish' },
    caption: {
      fr: 'Exfoliation douce aux micro-cristaux et huiles précieuses d’amande & jojoba.',
      en: 'Gentle micro-crystal exfoliation infused with sweet almond & jojoba oils.',
    },
    badge: { fr: 'EXFOLIATION DOUCE', en: 'SILK EXFOLIATION' },
    videoUrl: './assets/videos/reel-gommage-exfoliant.mp4',
    posterUrl: './assets/images/gommage-exfoliant.jpg',
    duration: '0:05',
  },
];

export const DEFAULT_PROMO_BANNER: PromoBannerConfig = {
  enabled: true,
  presetName: 'Édition Éclat Bantou',
  text: {
    fr: '✦ OFFRE SPÉCIALE LA POUPÉE BANTOU • -15% SUR TOUTE LA GAMME CORPORELLE AVEC LE CODE BANTOU15 • LIVRAISON RAPIDE PARTOUT AU CAMEROUN & DIASPORA ✦',
    en: '✦ LA POUPÉE BANTOU SPECIAL OFFER • 15% OFF ALL BODY CARE WITH CODE BANTOU15 • FAST DELIVERY ACROSS CAMEROON & DIASPORA ✦',
  },
  promoCode: 'BANTOU15',
  globalDiscountPercent: 15,
  theme: 'gold-obsidian',
  countdownEnd: '2026-12-31T23:59:59',
  speedSeconds: 26,
};

export const PROMO_PRESETS: Record<string, Omit<PromoBannerConfig, 'enabled' | 'countdownEnd'>> = {
  blackFriday: {
    presetName: 'Black Friday (-30%)',
    text: {
      fr: '🔥 BLACK FRIDAY BANTOU • -30% SUR TOUS NOS SOINS CORPORELS • CODE : BLACK30 • STOCKS LIMITÉS — COMMANDEZ SUR WHATSAPP +237 686 05 93 82 🔥',
      en: '🔥 BANTOU BLACK FRIDAY • 30% OFF ALL BODY CARE • CODE: BLACK30 • LIMITED STOCK — ORDER ON WHATSAPP +237 686 05 93 82 🔥',
    },
    promoCode: 'BLACK30',
    globalDiscountPercent: 30,
    theme: 'terracotta-fire',
    speedSeconds: 22,
  },
  eclatStandard: {
    presetName: 'Édition Éclat (-15%)',
    text: {
      fr: '✦ OFFRE SPÉCIALE LA POUPÉE BANTOU • -15% SUR TOUTE LA GAMME CORPORELLE AVEC LE CODE BANTOU15 • LIVRAISON RAPIDE PARTOUT AU CAMEROUN ✦',
      en: '✦ LA POUPÉE BANTOU SPECIAL OFFER • 15% OFF ALL BODY CARE WITH CODE BANTOU15 • FAST DELIVERY ACROSS CAMEROON ✦',
    },
    promoCode: 'BANTOU15',
    globalDiscountPercent: 15,
    theme: 'gold-obsidian',
    speedSeconds: 26,
  },
  freeShipping: {
    presetName: 'Livraison Offerte',
    text: {
      fr: '✨ LIVRAISON OFFERTE À DOUALA & YAOUNDÉ DÈS 2 PRODUITS ACHETÉS • SOINS CORPORELS 100% NATURELS • CODE : FREESHIP ✨',
      en: '✨ FREE DELIVERY IN DOUALA & YAOUNDÉ ON 2+ ITEMS • 100% NATURAL BODY CARE • CODE: FREESHIP ✨',
    },
    promoCode: 'FREESHIP',
    globalDiscountPercent: 0,
    theme: 'emerald-royal',
    speedSeconds: 28,
  },
};

export const DEFAULT_SETTINGS: StoreSettings = {
  brandName: 'La Poupée Bantou',
  city: 'Douala & Yaoundé',
  country: 'Cameroun',
  deliveryNote: {
    fr: 'Livraison express partout au Cameroun (24h–48h) et expéditions internationales.',
    en: 'Express delivery across Cameroon (24h–48h) and worldwide diaspora shipping.',
  },
  social: {
    whatsappNumber: '+237 686059382',
    email: 'commandes@lapoupeebantou.com',
    tiktok: 'https://www.tiktok.com/@lapoupeebantou',
    instagram: 'https://www.instagram.com/lapoupeebantou',
    youtube: 'https://www.youtube.com/@lapoupeebantou',
    linkedin: 'https://www.linkedin.com/company/la-poupee-bantou',
    facebook: 'https://www.facebook.com/lapoupeebantou',
  },
  adminPin: 'Bantou_poupée@2026',
  currencySymbol: 'FCFA',
};

export const DEFAULT_FAQ: FaqItem[] = [
  {
    id: 'faq-1',
    question: {
      fr: 'Vos soins corporels contiennent-ils de l’hydroquinone ou des corticoïdes ?',
      en: 'Do your body care products contain hydroquinone or steroids?',
    },
    answer: {
      fr: 'Absolument pas. Tous les soins La Poupée Bantou Skin Care sont formulés sans hydroquinone, sans mercure et sans corticoïdes. Nous privilégions les actifs botaniques africains (karité brut, baobab, savon noir artisanal) associés à des actifs dermatologiques sûrs (niacinamide, acide azélaïque, zinc, panthénol).',
      en: 'Absolutely not. Every La Poupée Bantou Skin Care formula is 100% free from hydroquinone, mercury, and steroids. We combine authentic African botanicals (raw shea, baobab, black soap) with safe dermatological actives (niacinamide, azelaic acid, zinc, panthenol).',
    },
  },
  {
    id: 'faq-2',
    question: {
      fr: 'Comment commander mes produits rapidement ?',
      en: 'How can I place an order quickly?',
    },
    answer: {
      fr: 'Vous pouvez commander directement en un clic via WhatsApp au +237 686 05 93 82, par e-mail via notre formulaire de commande intégré, ou en message privé sur TikTok, Instagram, YouTube et LinkedIn avec votre panier pré-rempli.',
      en: 'You can order directly in one click via WhatsApp at +237 686 05 93 82, by email through our built-in checkout drawer, or via DM on TikTok, Instagram, YouTube, and LinkedIn with your pre-filled cart summary.',
    },
  },
  {
    id: 'faq-3',
    question: {
      fr: 'Livrez-vous partout au Cameroun et à l’international ?',
      en: 'Do you deliver across Cameroon and internationally?',
    },
    answer: {
      fr: 'Oui ! Nous livrons en 24h à Douala et Yaoundé, en 24h–48h dans toutes les régions du Cameroun (Bafoussam, Kribi, Garoua, Limbe, Buea, Bamenda…), et nous expédions également vers l’Europe, l’Amérique du Nord et l’Afrique Centrale.',
      en: 'Yes! We offer 24h delivery in Douala & Yaoundé, 24–48h shipping across all regions of Cameroon, plus international shipping to Europe, North America, and Central Africa.',
    },
  },
  {
    id: 'faq-4',
    question: {
      fr: 'Quelle routine corporelle choisir pour un éclat uniforme sans taches ?',
      en: 'Which body routine should I choose for an even, spotless glow?',
    },
    answer: {
      fr: 'Nous recommandons le Rituel Éclat Complet : nettoyez quotidiennement avec le Gel de Douche Or ou le Savon Noir Enrichi, exfoliez 1 à 2 fois par semaine avec le Gommage Exfoliant, puis appliquez le Sérum Anti-Taches suivi du Lait Hydratant Corps.',
      en: 'We recommend the Complete Radiance Ritual: cleanse daily with Gold Shower Gel or Enriched Black Soap, exfoliate 1–2 times weekly with our Body Scrub, then apply the Dark-Spot Serum followed by our Moisturizing Body Milk.',
    },
  },
  {
    id: 'faq-5',
    question: {
      fr: 'Les produits conviennent-ils aux peaux sensibles ou sujettes aux boutons sur le dos ?',
      en: 'Are the products suitable for sensitive skin or back/body acne?',
    },
    answer: {
      fr: 'Oui ! Notre Crème Anti-Acnée à l’acide azélaïque, niacinamide, zinc et huile de jojoba est spécialement formulée pour assainir le dos, les épaules et les zones sensibles sans boucher les pores ni assécher la peau.',
      en: 'Yes! Our Anti-Acne Cream with azelaic acid, niacinamide, zinc, and jojoba oil is specially crafted to clarify back, shoulders, and sensitive zones without clogging pores or drying out skin.',
    },
  },
  {
    id: 'faq-6',
    question: {
      fr: 'Comment conserver mes soins naturels La Poupée Bantou ?',
      en: 'How should I store my natural La Poupée Bantou products?',
    },
    answer: {
      fr: 'Conservez vos flacons et pots à l’abri de la lumière directe du soleil et de la chaleur excessive, bien refermés après chaque usage. Pour le Savon Noir et le Gommage, évitez d’introduire de l’eau directement dans le pot.',
      en: 'Store your bottles and jars away from direct sunlight and excess heat, tightly closed after each use. For Black Soap and Body Scrub, avoid getting water directly inside the jar.',
    },
  },
];

export const DEFAULT_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Nadine M.',
    city: 'Douala, Cameroun',
    productId: 'lait-hydratant-250',
    rating: 5,
    comment:
      'Le Lait Hydratant est une merveille ! Ma peau reste douce, lumineuse et satinée toute la journée sans effet gras même sous la chaleur de Douala. Le parfum est divin.',
    date: '2026-11-18',
    verified: true,
  },
  {
    id: 'rev-2',
    author: 'Clarisse T.',
    city: 'Yaoundé, Cameroun',
    productId: 'savon-noir-250',
    rating: 5,
    comment:
      'Le Savon Noir dans son pot à couvercle en bois est incroyable. En 3 semaines mon grain de peau est beaucoup plus lisse et mes anciennes marques sur les épaules se sont nettement estompées.',
    date: '2026-11-24',
    verified: true,
  },
  {
    id: 'rev-3',
    author: 'Amina K.',
    city: 'Paris, France',
    productId: 'serum-anti-taches-50',
    rating: 5,
    comment:
      'Commandé sur WhatsApp, reçu en parfait état ! Le Sérum Anti-Taches mélangé au Lait Hydratant m’a redonné un éclat uniforme naturel. Zéro irritation, 100% approuvé.',
    date: '2026-11-29',
    verified: true,
  },
  {
    id: 'rev-4',
    author: 'Stéphanie B.',
    city: 'Bafoussam, Cameroun',
    productId: 'gommage-exfoliant-220',
    rating: 5,
    comment:
      'Le Gommage Exfoliant laisse une peau de velours dès la première utilisation. Combiné au Gel de Douche Or, c’est vraiment un rituel spa haut de gamme à la maison.',
    date: '2026-12-01',
    verified: true,
  },
];
