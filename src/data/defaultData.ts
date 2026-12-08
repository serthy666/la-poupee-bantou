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
      fr: 'Galerie 360° • 8 Soins Corporels Authentiques',
      en: '360° Gallery • 8 Authentic Body Care Rituals',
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
      fr: 'Lait Hydratant — Blanc & Or',
      en: 'Moisturizing Milk — Ivory & Gold',
    },
    shortName: {
      fr: 'LAIT HYDRATANT',
      en: 'BODY MILK',
    },
    tagline: {
      fr: 'Acide hyaluronique, Niacinamide & Urée',
      en: 'Hyaluronic Acid, Niacinamide & Urea',
    },
    description: {
      fr: 'Soin corporel hydratant haute tolérance associant Acide hyaluronique, Niacinamide et Urée. Hydrate intensément, lisse le grain de peau et révèle un éclat uniforme au quotidien.',
      en: 'High-tolerance moisturizing body milk formulated with Hyaluronic Acid, Niacinamide, and Urea. Deeply hydrates, smooths texture, and reveals an even daily glow.',
    },
    usage: {
      fr: 'Appliquer généreusement matin et soir sur l’ensemble du corps propre par mouvements circulaires ascendants.',
      en: 'Apply generously morning and evening over clean body skin using upward circular motions.',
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
    featured: true,
    composition: [
      {
        id: 'lh-1',
        icon: 'droplet',
        badge: { fr: 'ACTIF 01 • HYDRATATION', en: 'ACTIVE 01 • HYDRATION' },
        title: { fr: 'ACIDE HYALURONIQUE', en: 'HYALURONIC ACID' },
        subtitle: { fr: 'Hydratation intense & repulpante', en: 'Deep plumping hydration' },
        description: {
          fr: 'Capte et retient durablement l’eau au cœur de l’épiderme pour une peau rebondie, souple et douce dès la première application.',
          en: 'Binds and retains moisture deep inside the epidermis for plump, supple, soft body skin from the very first application.',
        },
        highlightColor: '#F5D276',
      },
      {
        id: 'lh-2',
        icon: 'sparkles',
        badge: { fr: 'ACTIF 02 • ÉCLAT', en: 'ACTIVE 02 • RADIANCE' },
        title: { fr: 'NIACINAMIDE', en: 'NIACINAMIDE' },
        subtitle: { fr: 'Vitamine B3 unifiante', en: 'Tone-evening Vitamin B3' },
        description: {
          fr: 'Renforce la barrière cutanée, affine le grain de peau et ravive l’éclat naturel uniforme de toutes les carnations.',
          en: 'Strengthens the skin barrier, refines texture, and awakens an even, luminous glow across every complexion.',
        },
        highlightColor: '#E7B14A',
      },
      {
        id: 'lh-3',
        icon: 'leaf',
        badge: { fr: 'ACTIF 03 • LISSAGE', en: 'ACTIVE 03 • SMOOTHING' },
        title: { fr: 'URÉE', en: 'UREA' },
        subtitle: { fr: 'Douceur satinée anti-sécheresse', en: 'Silky anti-dryness care' },
        description: {
          fr: 'Élimine les zones sèches et rugueuses tout en assouplissant durablement l’épiderme pour un toucher velours immédiat.',
          en: 'Smooths dry, rough patches while keeping body skin deeply supple with an instant velvety finish.',
        },
        highlightColor: '#DFB968',
      },
      {
        id: 'lh-4',
        icon: 'shield',
        badge: { fr: 'FORMULE • 250 ML', en: 'FORMULA • 250 ML' },
        title: { fr: 'SANS HYDROQUINONE', en: 'HYDROQUINONE FREE' },
        subtitle: { fr: 'Respecte chaque carnation', en: 'Respects every skin tone' },
        description: {
          fr: 'Formule clean testée pour sublimer la beauté naturelle du corps au quotidien, sans film gras ni agents agressifs.',
          en: 'Clean daily formula crafted to elevate natural body radiance with zero greasy residue or harsh agents.',
        },
        highlightColor: '#C8A24A',
      },
    ],
  },
  {
    id: 'lait-hydratant-noir-250',
    sku: 'LPB-LHN-250',
    name: {
      fr: 'Lait Hydratant — Édition Noir & Or',
      en: 'Moisturizing Milk — Noir & Gold',
    },
    shortName: {
      fr: 'LAIT NOIR & OR',
      en: 'NOIR BODY MILK',
    },
    tagline: {
      fr: 'Acide hyaluronique, Niacinamide & Urée',
      en: 'Hyaluronic Acid, Niacinamide & Urea',
    },
    description: {
      fr: 'Notre soin hydratant signature dans son écrin Prestige Noir & Or. Formulé avec de l’Acide hyaluronique, de la Niacinamide et de l’Urée pour une peau intensément nourrie et lumineuse.',
      en: 'Our signature moisturizing milk in its Prestige Noir & Gold edition. Formulated with Hyaluronic Acid, Niacinamide, and Urea for deeply nourished, luminous skin.',
    },
    usage: {
      fr: 'Appliquer généreusement matin et soir sur l’ensemble du corps propre jusqu’à pénétration complète.',
      en: 'Apply generously morning and evening onto clean body skin until fully absorbed.',
    },
    volume: '250 ml',
    category: 'hydratation',
    shelfId: 'shelf-glow',
    bottleShape: 'pump',
    priceXaf: 10000,
    discountPercent: 0,
    image: './assets/images/lait-hydratant-noir.webp',
    hoverMedia: './assets/hover/hover-lait-hydratant-noir.webp',
    accentColor: '#D4AF37',
    secondaryColor: '#15120F',
    labelStyle: 'ebony-gold',
    inStock: true,
    featured: true,
    composition: [
      {
        id: 'lhn-1',
        icon: 'droplet',
        badge: { fr: 'ACTIF 01 • HYDRATATION', en: 'ACTIVE 01 • HYDRATION' },
        title: { fr: 'ACIDE HYALURONIQUE', en: 'HYALURONIC ACID' },
        subtitle: { fr: 'Hydratation multi-couches', en: 'Multi-layer hydration' },
        description: {
          fr: 'Maintient un taux d’hydratation optimal tout au long de la journée pour une peau douce et satinée.',
          en: 'Maintains optimal moisture all day long for silky, smooth skin.',
        },
        highlightColor: '#F5D276',
      },
      {
        id: 'lhn-2',
        icon: 'sparkles',
        badge: { fr: 'ACTIF 02 • ÉCLAT', en: 'ACTIVE 02 • RADIANCE' },
        title: { fr: 'NIACINAMIDE', en: 'NIACINAMIDE' },
        subtitle: { fr: 'Unifie & illumine le teint', en: 'Evens & brightens tone' },
        description: {
          fr: 'Améliore l’uniformité du grain de peau, atténue les zones ternes et fortifie la barrière cutanée.',
          en: 'Improves skin tone uniformity, revives dull zones, and strengthens the skin barrier.',
        },
        highlightColor: '#E7B14A',
      },
      {
        id: 'lhn-3',
        icon: 'leaf',
        badge: { fr: 'ACTIF 03 • LISSAGE', en: 'ACTIVE 03 • SMOOTHING' },
        title: { fr: 'URÉE', en: 'UREA' },
        subtitle: { fr: 'Souplesse & nutrition 48h', en: '48h suppleness & care' },
        description: {
          fr: 'Lisse instantanément les rugosités et restaure le confort des peaux sèches à très sèches.',
          en: 'Instantly smooths rough skin and restores comfort to dry skin.',
        },
        highlightColor: '#DFB968',
      },
      {
        id: 'lhn-4',
        icon: 'shield',
        badge: { fr: 'ÉDITION PRESTIGE • 250 ML', en: 'PRESTIGE EDITION • 250 ML' },
        title: { fr: 'TOLÉRANCE QUOTIDIENNE', en: 'DAILY TOLERANCE' },
        subtitle: { fr: 'Flacon pompe or 250 ml', en: '250 ml gold pump bottle' },
        description: {
          fr: 'Texture fluide à absorption rapide permettant de s’habiller immédiatement après l’application.',
          en: 'Fast-absorbing silky texture so you can dress right after application.',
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
      fr: 'Nectar lavant nacré • Contenance 500 g',
      en: 'Pearlescent cleansing nectar • 500 g',
    },
    description: {
      fr: 'Un gel douche corporel luxueux à la mousse fine et nacrée. Nettoie délicatement tout en laissant la peau souple, douce et délicatement parfumée.',
      en: 'A luxurious pearlescent body wash with a fine lather. Gently cleanses while leaving your skin supple, soft, and delicately scented.',
    },
    usage: {
      fr: 'Faire mousser sur peau humide avec un gant doux, masser délicatement le corps puis rincer à l’eau tiède.',
      en: 'Lather onto damp skin with a soft washcloth, gently massage over the body, then rinse with warm water.',
    },
    volume: '500 g',
    category: 'nettoyage',
    shelfId: 'shelf-cleanse',
    bottleShape: 'shower-gold',
    priceXaf: 6500,
    discountPercent: 0,
    image: './assets/images/gel-douche-or.webp',
    hoverMedia: './assets/hover/hover-gel-douche.webp',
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
        badge: { fr: 'GLYCÉRINE VÉGÉTALE & ARGAN', en: 'PLANT GLYCERIN & ARGAN' },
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
      fr: 'Savon Noir',
      en: 'African Black Soap',
    },
    shortName: {
      fr: 'SAVON NOIR',
      en: 'BLACK SOAP',
    },
    tagline: {
      fr: 'Hydratant — Anti-vergetures — Anti-taches',
      en: 'Moisturizing — Anti-Stretch Marks — Anti-Dark Spots',
    },
    description: {
      fr: 'Notre célèbre pâte de savon noir artisanal logée dans son écrin noir mat à couvercle en bois naturel. Action triple : hydratant, anti-vergetures et anti-taches pour une peau nette et lumineuse.',
      en: 'Our signature artisanal black soap paste housed in matte obsidian with a natural wood lid. Triple action: moisturizing, anti-stretch marks, and anti-dark spots.',
    },
    usage: {
      fr: 'Prélever une noisette, appliquer sur peau humide 2 à 3 minutes en masque corporel doux puis masser au gant kessa et rincer.',
      en: 'Take a small amount, leave on damp body skin for 2–3 minutes as a purifying veil, massage gently and rinse.',
    },
    volume: '250 g',
    category: 'nettoyage',
    shelfId: 'shelf-cleanse',
    bottleShape: 'wood-jar',
    priceXaf: 8500,
    discountPercent: 0,
    image: './assets/images/savon-noir.webp',
    hoverMedia: './assets/hover/hover-savon-noir.webp',
    accentColor: '#C98A54',
    secondaryColor: '#171412',
    labelStyle: 'ebony-white',
    inStock: true,
    featured: true,
    composition: [
      {
        id: 'sn-1',
        icon: 'droplet',
        badge: { fr: 'ACTION 01 • HYDRATATION', en: 'ACTION 01 • HYDRATION' },
        title: { fr: 'HYDRATANT INTENSE', en: 'DEEP HYDRATION' },
        subtitle: { fr: 'Lait, vitamines & beurres purs', en: 'Milk, vitamins & raw butters' },
        description: {
          fr: 'Nourrit et hydrate l’épiderme dès la douche pour une peau souple et veloutée sans sensation de tiraillement.',
          en: 'Nourishes and hydrates body skin right from the shower for supple comfort with zero tightness.',
        },
        highlightColor: '#E8C089',
      },
      {
        id: 'sn-2',
        icon: 'sparkles',
        badge: { fr: 'ACTION 02 • FERMETÉ', en: 'ACTION 02 • ELASTICITY' },
        title: { fr: 'ANTI-VERGETURES', en: 'ANTI-STRETCH MARKS' },
        subtitle: { fr: 'Beurres purs & vitamines actives', en: 'Pure botanical butters & vitamins' },
        description: {
          fr: 'Améliore l’élasticité cutanée et aide à prévenir et atténuer visiblement l’apparence des vergetures sur le corps.',
          en: 'Enhances skin elasticity and visibly helps prevent and smooth the appearance of body stretch marks.',
        },
        highlightColor: '#D4A36A',
      },
      {
        id: 'sn-3',
        icon: 'leaf',
        badge: { fr: 'ACTION 03 • UNIFORMITÉ', en: 'ACTION 03 • CLARIFYING' },
        title: { fr: 'ANTI-TACHES', en: 'ANTI-DARK SPOTS' },
        subtitle: { fr: 'Savon noir artisanal purifiant', en: 'Purifying artisanal black soap' },
        description: {
          fr: 'Désincruste les pores, élimine les cellules mortes et estompe progressivement les taches et imperfections corporelles.',
          en: 'Clears pores, sweeps away dead cells, and helps fade dark spots and body blemishes.',
        },
        highlightColor: '#F3DCAC',
      },
      {
        id: 'sn-4',
        icon: 'shield',
        badge: { fr: 'SOIN CORPS • 250 G', en: 'BODY CARE • 250 G' },
        title: { fr: 'TOLÉRANCE QUOTIDIENNE', en: 'DAILY BALANCE' },
        subtitle: { fr: 'Sans agents agressifs', en: 'Zero harsh agents' },
        description: {
          fr: 'Préserve le film protecteur naturel pour une sensation de peau propre, lisse et lumineuse après chaque rituel.',
          en: 'Preserves natural hydration so your skin feels deeply clean, smooth, and radiant after every ritual.',
        },
        highlightColor: '#C58A4A',
      },
    ],
  },
  {
    id: 'serum-anti-taches-50',
    sku: 'LPB-SAT-50',
    name: {
      fr: 'Sérum Anti-Taches',
      en: 'Dark-Spot Correcting Serum',
    },
    shortName: {
      fr: 'SÉRUM ANTI-TACHES',
      en: 'DARK-SPOT SERUM',
    },
    tagline: {
      fr: 'Acide tranexamique, Acide hyaluronique & Niacinamide',
      en: 'Tranexamic Acid, Hyaluronic Acid & Niacinamide',
    },
    description: {
      fr: 'Élixir cristallin concentré en Acide tranexamique, Acide hyaluronique et Niacinamide pour corriger les taches brunes, unifier le teint et hydrater intensément.',
      en: 'Concentrated crystal serum combining Tranexamic Acid, Hyaluronic Acid, and Niacinamide to fade dark spots, even skin tone, and deeply hydrate.',
    },
    usage: {
      fr: 'Déposer quelques gouttes matin et soir directement sur les zones ciblées propres ou mélanger dans le creux de la main avec votre Lait Hydratant.',
      en: 'Apply a few drops morning and night directly on targeted clean areas or blend in your palm with our Body Milk.',
    },
    volume: '50 ml',
    category: 'soins-cibles',
    shelfId: 'shelf-glow',
    bottleShape: 'dropper',
    priceXaf: 3500,
    discountPercent: 0,
    image: './assets/images/serum-anti-taches.webp',
    hoverMedia: './assets/hover/hover-serum-anti-taches.webp',
    accentColor: '#E5BE52',
    secondaryColor: '#1E1A14',
    labelStyle: 'crystal-gold',
    inStock: true,
    featured: true,
    composition: [
      {
        id: 'sat-1',
        icon: 'sparkles',
        badge: { fr: 'ACTIF 01 • ANTI-TACHES', en: 'ACTIVE 01 • DARK SPOTS' },
        title: { fr: 'ACIDE TRANEXAMIQUE', en: 'TRANEXAMIC ACID' },
        subtitle: { fr: 'Cible l’hyperpigmentation', en: 'Targets hyperpigmentation' },
        description: {
          fr: 'Agit efficacement sur les taches tenaces, cicatrices et zones d’ombre pour restaurer un teint clair et homogène.',
          en: 'Effectively targets stubborn dark spots, post-blemish marks, and uneven zones for luminous clarity.',
        },
        highlightColor: '#F7D774',
      },
      {
        id: 'sat-2',
        icon: 'droplet',
        badge: { fr: 'ACTIF 02 • HYDRATATION', en: 'ACTIVE 02 • HYDRATION' },
        title: { fr: 'ACIDE HYALURONIQUE', en: 'HYALURONIC ACID' },
        subtitle: { fr: 'Hydratation cristalline', en: 'Weightless hydration' },
        description: {
          fr: 'Hydrate et repulpe l’épiderme instantanément tout en facilitant la pénétration optimale des actifs correcteurs.',
          en: 'Instantly hydrates and plumps the skin while optimizing penetration of brightening actives.',
        },
        highlightColor: '#E1B148',
      },
      {
        id: 'sat-3',
        icon: 'leaf',
        badge: { fr: 'ACTIF 03 • UNIFORMITÉ', en: 'ACTIVE 03 • UNIFORMITY' },
        title: { fr: 'NIACINAMIDE', en: 'NIACINAMIDE' },
        subtitle: { fr: 'Grain de peau affiné', en: 'Refined skin texture' },
        description: {
          fr: 'Freine le transfert excessif de mélanine vers la surface, resserre les pores et illumine le grain de peau.',
          en: 'Moderates excess melanin transfer, refines pores, and brightens skin tone.',
        },
        highlightColor: '#F0CC6F',
      },
      {
        id: 'sat-4',
        icon: 'shield',
        badge: { fr: 'CONTENANCE • 50 ML', en: 'SIZE • 50 ML' },
        title: { fr: 'SÉCURITÉ DERMATOLOGIQUE', en: 'DERMATOLOGICAL SAFETY' },
        subtitle: { fr: 'Zéro corticoïdes • Sans hydroquinone', en: 'Steroid & hydroquinone free' },
        description: {
          fr: 'Conçu pour une utilisation sûre et régulière, sans effet rebond ni fragilisation de l’épiderme.',
          en: 'Engineered for safe, consistent daily care without rebound pigmentation or thinning.',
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
    image: './assets/images/gommage-exfoliant.webp',
    hoverMedia: './assets/hover/hover-gommage-exfoliant.webp',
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
      fr: 'Crème Anti-Acné',
      en: 'Anti-Acne Cream',
    },
    shortName: {
      fr: 'CRÈME ANTI-ACNÉ',
      en: 'ANTI-ACNE CREAM',
    },
    tagline: {
      fr: 'Acide azélaïque, Niacinamide, Panthénol, Zinc & Huile de jojoba',
      en: 'Azelaic acid, Niacinamide, Panthenol, Zinc & Jojoba oil',
    },
    description: {
      fr: 'Formule complète Aqua (water), Acide azélaïque, Niacinamide, Panthénol, Zinc, Huile de jojoba et conservateurs. Purifie les imperfections, calme les rougeurs et estompe les marques.',
      en: 'Complete formula with Aqua (water), Azelaic acid, Niacinamide, Panthenol, Zinc, Jojoba oil, and preservatives. Clarifies blemishes, calms redness, and fades marks.',
    },
    usage: {
      fr: 'Appliquer tous les soirs sur une peau propre, jusqu’à absorption totale de la crème.',
      en: 'Apply every evening onto clean skin until completely absorbed.',
    },
    volume: '100 ml',
    category: 'soins-cibles',
    shelfId: 'shelf-glow',
    bottleShape: 'cream-jar',
    priceXaf: 5000,
    discountPercent: 0,
    image: './assets/images/creme-anti-acnee.webp',
    hoverMedia: './assets/hover/hover-creme-anti-acnee.webp',
    accentColor: '#C99B3B',
    secondaryColor: '#FBF7F0',
    labelStyle: 'ivory-gold',
    inStock: true,
    featured: false,
    composition: [
      {
        id: 'caa-1',
        icon: 'sparkles',
        badge: { fr: 'AQUA • ACIDE AZÉLAÏQUE', en: 'AQUA • AZELAIC ACID' },
        title: { fr: 'ACIDE AZÉLAÏQUE', en: 'AZELAIC ACID' },
        subtitle: { fr: 'Purifie les pores & imperfections', en: 'Unclogs pores & blemishes' },
        description: {
          fr: 'Cible efficacement les boutons et zones réactives tout en calmant l’inflammation sans irriter.',
          en: 'Effectively targets blemishes and reactive zones while calming inflammation gently.',
        },
        highlightColor: '#EBC258',
      },
      {
        id: 'caa-2',
        icon: 'shield',
        badge: { fr: 'ACTIF 02 • ANTI-MARQUES', en: 'ACTIVE 02 • MARK CONTROL' },
        title: { fr: 'NIACINAMIDE', en: 'NIACINAMIDE' },
        subtitle: { fr: 'Séborégulateur & éclat net', en: 'Sebum & blemish mark control' },
        description: {
          fr: 'Régule l’excès de sébum, resserre les pores et atténue visiblement les marques post-acné.',
          en: 'Balances excess sebum, refines pores, and visibly fades post-acne marks.',
        },
        highlightColor: '#D9AC4A',
      },
      {
        id: 'caa-3',
        icon: 'droplet',
        badge: { fr: 'ACTIF 03 • RÉPARATION', en: 'ACTIVE 03 • REPAIR' },
        title: { fr: 'PANTHÉNOL & ZINC', en: 'PANTHENOL & ZINC' },
        subtitle: { fr: 'Assainissant & apaisant', en: 'Purifying & soothing duo' },
        description: {
          fr: 'Le Zinc assainit les imperfections tandis que le Panthénol répare et hydrate la barrière cutanée.',
          en: 'Zinc purifies blemishes while Panthenol repairs and soothes the skin barrier.',
        },
        highlightColor: '#F3D27A',
      },
      {
        id: 'caa-4',
        icon: 'leaf',
        badge: { fr: 'HUILE DE JOJOBA • CONSERVATEURS', en: 'JOJOBA OIL • PRESERVATIVES' },
        title: { fr: 'HUILE DE JOJOBA', en: 'JOJOBA OIL' },
        subtitle: { fr: 'Absorption totale chaque soir', en: 'Total nightly absorption' },
        description: {
          fr: 'Non comédogène, l’huile de jojoba équilibre l’hydratation jusqu’à absorption totale de la crème chaque soir.',
          en: 'Non-comedogenic jojoba oil balances moisture until total nightly absorption.',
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
      fr: 'GEL DE DOUCHE',
      en: 'SHOWER GEL',
    },
    tagline: {
      fr: 'Fraîcheur botanique nacrée • Contenance 500 g',
      en: 'Pearlescent botanical freshness • 500 g',
    },
    description: {
      fr: 'La formule emblématique La Poupée Bantou habillée de motifs géométriques noirs ancestraux. Un gel lavant nacré ultra-doux pour nettoyer et adoucir la peau au quotidien.',
      en: 'The iconic La Poupée Bantou formula dressed in ancestral black geometric motifs. An ultra-gentle pearlescent wash for daily cleansing.',
    },
    usage: {
      fr: 'Appliquer quotidiennement sous la douche sur peau humide, émulsionner délicatement puis rincer abondamment.',
      en: 'Apply daily in the shower onto damp skin, work into a creamy lather, and rinse thoroughly.',
    },
    volume: '500 g',
    category: 'nettoyage',
    shelfId: 'shelf-cleanse',
    bottleShape: 'shower-classic',
    priceXaf: 6500,
    discountPercent: 0,
    image: './assets/images/gel-douche-classique.webp',
    hoverMedia: './assets/hover/hover-gel-douche.webp',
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
      fr: 'Acide hyaluronique, Niacinamide & Urée : hydratation intense sans film gras.',
      en: 'Hyaluronic Acid, Niacinamide & Urea: deep hydration with zero greasy residue.',
    },
    badge: { fr: 'À LA UNE • BEST-SELLER', en: 'FEATURED • BESTSELLER' },
    videoUrl: './assets/videos/film-publicitaire-bantou.mp4',
    posterUrl: './assets/images/lait-hydratant.webp',
    duration: '0:28',
  },
  {
    id: 'reel-2',
    productId: 'savon-noir-250',
    title: { fr: 'Savon Noir — Triple Action', en: 'Black Soap — Triple Action' },
    caption: {
      fr: 'Hydratant, anti-vergetures et anti-taches dans son pot noir à couvercle en bois.',
      en: 'Moisturizing, anti-stretch marks & dark spots in its wood-lid obsidian jar.',
    },
    badge: { fr: 'RITUEL PURIFIANT', en: 'PURIFYING RITUAL' },
    videoUrl: './assets/videos/film-publicitaire-bantou.mp4',
    posterUrl: './assets/images/savon-noir.webp',
    duration: '0:28',
  },
  {
    id: 'reel-3',
    productId: 'serum-anti-taches-50',
    title: { fr: 'Sérum Anti-Taches — Pureté Concentrée', en: 'Dark-Spot Serum — Pure Elixir' },
    caption: {
      fr: 'Acide tranexamique, Acide hyaluronique & Niacinamide pour unifier votre teint.',
      en: 'Tranexamic Acid, Hyaluronic Acid & Niacinamide to unify your skin tone.',
    },
    badge: { fr: 'SOIN CIBLÉ', en: 'TARGETED CARE' },
    videoUrl: './assets/videos/film-publicitaire-bantou.mp4',
    posterUrl: './assets/images/serum-anti-taches.webp',
    duration: '0:28',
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
    videoUrl: './assets/videos/film-publicitaire-bantou.mp4',
    posterUrl: './assets/images/gommage-exfoliant.webp',
    duration: '0:28',
  },
];

export const DEFAULT_PROMO_BANNER: PromoBannerConfig = {
  enabled: true,
  presetName: 'Collection Authentique',
  text: {
    fr: '✦ LA POUPÉE BANTOU SKIN CARE • SOINS CORPORELS 100% NATURELS • LIVRAISON RAPIDE PARTOUT AU CAMEROUN & DIASPORA • COMMANDES WHATSAPP : +237 686 05 93 82 ✦',
    en: '✦ LA POUPÉE BANTOU SKIN CARE • 100% NATURAL BODY CARE • FAST DELIVERY ACROSS CAMEROON & DIASPORA • WHATSAPP ORDERS: +237 686 05 93 82 ✦',
  },
  promoCode: 'BANTOU15',
  globalDiscountPercent: 0,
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
      fr: 'Absolument pas. Tous les soins La Poupée Bantou Skin Care sont formulés sans hydroquinone, sans mercure et sans corticoïdes. Nous associons des actifs dermatologiques reconnus (Acide hyaluronique, Niacinamide, Urée, Acide tranexamique, Acide azélaïque, Panthénol, Zinc, Huile de jojoba) au savoir-faire du Savon Noir artisanal.',
      en: 'Absolutely not. Every La Poupée Bantou Skin Care formula is 100% free from hydroquinone, mercury, and steroids. We combine proven dermatological actives (Hyaluronic Acid, Niacinamide, Urea, Tranexamic Acid, Azelaic Acid, Panthenol, Zinc, Jojoba Oil) with authentic artisanal black soap.',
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
      fr: 'Nous recommandons le Rituel Éclat Complet : nettoyez quotidiennement avec le Gel de Douche (Or ou Classique) ou le Savon Noir (Hydratant, Anti-vergetures & Anti-taches), exfoliez 1 à 2 fois par semaine avec le Gommage Exfoliant, puis appliquez le Sérum Anti-Taches (Acide tranexamique) suivi du Lait Hydratant (Blanc & Or ou Édition Noir & Or).',
      en: 'We recommend the Complete Radiance Ritual: cleanse daily with Shower Gel (Gold or Classic) or Black Soap (Moisturizing, Anti-Stretch Marks & Dark-Spot Care), exfoliate 1–2 times weekly with our Body Scrub, then apply the Dark-Spot Serum (Tranexamic Acid) followed by Moisturizing Body Milk (Ivory & Gold or Noir & Gold).',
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
      'Le Lait Hydratant à l’acide hyaluronique, niacinamide et urée est incroyable ! Peau douce, souple et lumineuse toute la journée sans film gras même sous la chaleur de Douala.',
    date: '2026-12-02',
    verified: true,
  },
  {
    id: 'rev-2',
    author: 'Clarisse T.',
    city: 'Yaoundé, Cameroun',
    productId: 'savon-noir-250',
    rating: 5,
    comment:
      'Le Savon Noir tient vraiment ses promesses hydratant, anti-vergetures et anti-taches ! En 3 semaines mon grain de peau est nettement plus net et unifié.',
    date: '2026-12-04',
    verified: true,
  },
  {
    id: 'rev-3',
    author: 'Amina K.',
    city: 'Paris, France',
    productId: 'serum-anti-taches-50',
    rating: 5,
    comment:
      'Le Sérum Anti-Taches à l’acide tranexamique et niacinamide à 3 500 FCFA est une pépite ! Quelques gouttes dans mon Lait Hydratant Noir & Or et mon teint est éclatant.',
    date: '2026-12-05',
    verified: true,
  },
  {
    id: 'rev-4',
    author: 'Stéphanie B.',
    city: 'Bafoussam, Cameroun',
    productId: 'creme-anti-acnee-100',
    rating: 5,
    comment:
      'La Crème Anti-Acné à l’acide azélaïque, zinc et huile de jojoba absorbe vite chaque soir et a calmé mes imperfections sans jamais assécher ma peau.',
    date: '2026-12-07',
    verified: true,
  },
];
