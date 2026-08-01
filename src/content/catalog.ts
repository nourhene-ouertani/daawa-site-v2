export type Motif =
  | "zellige"
  | "floral"
  | "arch"
  | "minimal"
  | "confetti"
  | "luxe"
  | "botanical"
  | "neon"
  | "heart"
  | "moon";

export type TemplateDesign = {
  bg: string;
  panel: string;
  ink: string;
  muted: string;
  accent: string;
  accentSoft: string;
  heading: "display" | "serif-alt" | "thin" | "script";
  motif: Motif;
  dark: boolean;
};

export type ProgramItem = { time: string; label: string; detail?: string };
export type ContactItem = { name: string; role: string; phone: string };

export type TemplateDemo = {
  eyebrow: string;
  titleTop: string;
  amp: string;
  titleBottom: string;
  arabic: string;
  dateISO: string;
  dateText: string;
  timeText: string;
  venue: string;
  address: string;
  city: string;
  message: string;
  note: string;
  cta: string;

  /* ── Détails enrichis ─────────────────────────────── */
  /** Petit mot d'accueil affiché juste sous les prénoms */
  intro?: string;
  /** Vers / citation / poème court */
  verse?: string;
  /** Familles ou hôtes qui invitent */
  hosts?: string;
  /** Déroulé de la journée */
  program?: ProgramItem[];
  /** Code vestimentaire détaillé */
  dressCode?: string;
  /** Palette de couleurs suggérée aux invités */
  dressColors?: string[];
  /** Informations pratiques (parking, navette, hébergement…) */
  practical?: { label: string; value: string }[];
  /** Liste de cadeaux / cagnotte */
  gifts?: string;
  /** Personnes à contacter */
  contacts?: ContactItem[];
  /** Hashtag de l'événement */
  hashtag?: string;
  /** Date limite de réponse */
  rsvpBefore?: string;
  /** Mot de clôture */
  closing?: string;
};

export type Template = {
  slug: string;
  name: string;
  category: string;
  style: string;
  description: string;
  price: number;
  popular?: boolean;
  design: TemplateDesign;
  demo: TemplateDemo;
  mediaUrl?: string;
  mediaType?: "image" | "video";
};

export type Category = {
  slug: string;
  name: string;
  nameAr: string;
  short: string;
  description: string;
  accent: string;
  image: string;
  glyph: string;
};

// URLs des médias tunisiens
const TUNISIA_MEDIA = {
  sidiBouSaid: {
    video: "https://videos.pexels.com/video-files/34335676/14545645_3840_2160_60fps.mp4",
    image: "https://images.pexels.com/videos/34335676/pexels-photo-34335676.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  },
  beachWedding: {
    video: "https://videos.pexels.com/video-files/9474518/9474518-uhd_4096_2160_30fps.mp4",
    image: "https://images.pexels.com/videos/9474518/background-beach-beautiful-beauty-9474518.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  },
  coupleBeach: {
    video: "https://videos.pexels.com/video-files/5181951/5181951-uhd_3840_2160_30fps.mp4",
    image: "https://images.pexels.com/videos/5181951/pexels-photo-5181951.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  },
  carthage: {
    image: "https://images.pexels.com/photos/35644773/pexels-photo-35644773.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  },
  party: {
    video: "https://videos.pexels.com/video-files/7683160/7683160-uhd_3840_2160_25fps.mp4",
  },
};

export const categories: Category[] = [
  {
    slug: "mariage",
    name: "Mariage",
    nameAr: "زفاف",
    short: "Beige, doré et bord de mer",
    description:
      "Des faire-part lumineux, élégants et personnalisables avec vos photos ou vidéos. Une direction beige, champagne et doré pour un rendu très chic.",
    accent: "#c99a5b",
    image:
      "https://images.pexels.com/photos/38531674/pexels-photo-38531674.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    glyph: "◈",
  },
  {
    slug: "fiancailles-henne",
    name: "Fiançailles & Henné",
    nameAr: "خطوبة و حنة",
    short: "Tradition claire et raffinée",
    description:
      "Cartes tunisiennes en tons sable, henné doux et dorure fine, avec zellige discret et calligraphie arabe au centre.",
    accent: "#b9824a",
    image:
      "https://images.pexels.com/photos/29632052/pexels-photo-29632052.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    glyph: "❋",
  },
  {
    slug: "bride-to-be",
    name: "Bride to Be",
    nameAr: "عروس",
    short: "Champagne, rose et lumière",
    description:
      "Invitations pétillantes pour EVJF, brunch et girls night : table chic, bulles, rose doux et touches dorées.",
    accent: "#d9ad72",
    image:
      "https://images.pexels.com/photos/17808340/pexels-photo-17808340.png?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    glyph: "✦",
  },
  {
    slug: "baby-shower",
    name: "Baby Shower",
    nameAr: "مولود جديد",
    short: "Pastel, beige et tendresse",
    description:
      "Annonces de naissance et baby shower en palette beige, blanc, doré et pastel, avec nuages et étoiles animés.",
    accent: "#c9a66f",
    image:
      "https://images.pexels.com/photos/38258846/pexels-photo-38258846.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    glyph: "☾",
  },
  {
    slug: "business",
    name: "Événements Pro",
    nameAr: "فعاليات",
    short: "Corporate premium",
    description:
      "Invitations professionnelles claires et haut de gamme : gala, lancement, séminaire, cocktail, avec badge et RSVP.",
    accent: "#9b6f36",
    image:
      "https://images.pexels.com/photos/8903260/pexels-photo-8903260.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    glyph: "▦",
  },
  {
    slug: "soirees",
    name: "Soirées & Anniversaires",
    nameAr: "حفلات",
    short: "Fête élégante et lumineuse",
    description:
      "Anniversaires, sunset parties et dîners privés en ambiance champagne, bougies et dorures festives.",
    accent: "#c99a5b",
    image:
      "https://images.pexels.com/photos/8015270/pexels-photo-8015270.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    glyph: "✧",
  },
  {
    slug: "amour",
    name: "Cartes d'Amour",
    nameAr: "حب",
    short: "Romance douce et dorée",
    description:
      "Déclaration, Saint-Valentin ou demande : une carte privée en tons crème, rose champagne et or délicat.",
    accent: "#c99a5b",
    image:
      "https://images.pexels.com/photos/36098057/pexels-photo-36098057.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    glyph: "♡",
  },
];

const baseDemo: TemplateDemo = {
  eyebrow: "Nous avons l'honneur de vous inviter",
  titleTop: "Yasmine",
  amp: "&",
  titleBottom: "Mehdi",
  arabic: "بسم الله الرحمن الرحيم",
  dateISO: "2026-08-22T19:00:00+01:00",
  dateText: "Samedi 22 Août 2026",
  timeText: "19h00",
  venue: "Villa Didon",
  address: "Rue Mendès France, Carthage Byrsa",
  city: "Tunis",
  message:
    "C'est avec une immense joie que nous vous convions à célébrer notre union entourés de ceux que nous aimons.",
  note: "Tenue de soirée · Voiturier sur place",
  cta: "Confirmer ma présence",

  intro:
    "Après des années à marcher côte à côte, nous avons choisi de continuer le chemin ensemble. Votre présence rendra ce jour inoubliable.",
  verse:
    "« Et parmi Ses signes, Il a créé de vous, pour vous, des épouses pour que vous viviez en tranquillité avec elles et Il a mis entre vous de l'affection et de la bonté. »",
  hosts:
    "Monsieur & Madame Ben Salah · Monsieur & Madame Trabelsi ont la joie de vous convier",
  program: [
    { time: "18h30", label: "Accueil des invités", detail: "Cocktail de bienvenue au jardin" },
    { time: "19h00", label: "Cérémonie", detail: "Signature de l'acte & échange des vœux" },
    { time: "20h00", label: "Séance photo", detail: "Coucher de soleil sur la baie" },
    { time: "21h00", label: "Dîner", detail: "Menu tunisien revisité, service à table" },
    { time: "22h30", label: "Ouverture du bal", detail: "Première danse des mariés" },
    { time: "00h00", label: "Zaffa & Malouf", detail: "Orchestre traditionnel" },
    { time: "02h00", label: "Fin de soirée", detail: "Sortie aux cierges magiques" },
  ],
  dressCode:
    "Tenue de soirée exigée. Nous vous invitons à privilégier les tons clairs et dorés pour harmoniser les photos.",
  dressColors: ["#fffdf8", "#f2e6d4", "#dcb987", "#b98846", "#6f4a22"],
  practical: [
    { label: "Voiturier", value: "Service gratuit dès 18h00 à l'entrée principale" },
    { label: "Navette", value: "Départ à 17h45 depuis l'hôtel Movenpick Gammarth" },
    { label: "Hébergement", value: "Tarif négocié à la Villa Didon, code YM2026" },
    { label: "Enfants", value: "Espace garderie animé jusqu'à minuit" },
  ],
  gifts:
    "Votre présence est notre plus beau cadeau. Si vous souhaitez néanmoins nous gâter, une urne sera à votre disposition à l'entrée.",
  contacts: [
    { name: "Salma", role: "Témoin de la mariée", phone: "+216 22 145 890" },
    { name: "Karim", role: "Témoin du marié", phone: "+216 98 776 210" },
  ],
  hashtag: "#YasmineEtMehdi2026",
  rsvpBefore: "Merci de répondre avant le 1er août 2026",
  closing: "Avec tout notre amour, à très bientôt.",
};

const d = (over: Partial<TemplateDemo>): TemplateDemo => ({ ...baseDemo, ...over });

export const templates: Template[] = [
  /* ───────────────────────── MARIAGE ───────────────────────── */
  {
    slug: "carthage-or",
    name: "Carthage Gold",
    category: "mariage",
    style: "Royal",
    price: 129,
    popular: true,
    description:
      "Un mariage grandiose avec vue sur la mer. Or chaud et bleu profond, avec votre vidéo de couple en fond.",
    design: {
      bg: "linear-gradient(160deg,#1a3a52 0%,#2c5f7c 45%,#1a3a52 100%)",
      panel: "rgba(212,165,116,0.08)",
      ink: "#ffffff",
      muted: "rgba(255,255,255,0.75)",
      accent: "#d4a574",
      accentSoft: "rgba(212,165,116,0.3)",
      heading: "display",
      motif: "zellige",
      dark: true,
    },
    demo: d({}),
    mediaUrl: TUNISIA_MEDIA.carthage.image,
    mediaType: "image",
  },
  {
    slug: "sidi-bou-said",
    name: "Sidi Bou Saïd",
    category: "mariage",
    style: "Méditerranéen",
    price: 119,
    description:
      "Blanc et bleu azur, comme les ruelles de Sidi Bou Saïd. Inclut une vidéo aérienne du village.",
    design: {
      bg: "linear-gradient(180deg,#ffffff 0%,#e8f4fc 100%)",
      panel: "rgba(44,95,124,0.06)",
      ink: "#1a3a52",
      muted: "rgba(26,58,82,0.65)",
      accent: "#2c5f7c",
      accentSoft: "rgba(44,95,124,0.2)",
      heading: "thin",
      motif: "arch",
      dark: false,
    },
    demo: d({
      titleTop: "Sarra",
      titleBottom: "Skander",
      venue: "Dar Saïd",
      address: "Rue Toumi, Sidi Bou Saïd",
      city: "Tunis",
      dateISO: "2026-07-04T18:00:00+01:00",
      dateText: "Samedi 4 Juillet 2026",
      timeText: "18h00",
      note: "Coucher de soleil sur le golfe · Tenue blanche & bleue",
    }),
    mediaUrl: TUNISIA_MEDIA.sidiBouSaid.video,
    mediaType: "video",
  },
  {
    slug: "plage-doree",
    name: "Plage Dorée",
    category: "mariage",
    style: "Beach Wedding",
    price: 139,
    popular: true,
    description:
      "Mariage les pieds dans le sable. Vidéo en fond, tons champagne, sable chaud et dorure délicate.",
    design: {
      bg: "linear-gradient(170deg,#fffaf2 0%,#f4eadb 48%,#ead8bf 100%)",
      panel: "rgba(255,250,242,0.46)",
      ink: "#3b2a1a",
      muted: "rgba(75,55,34,0.68)",
      accent: "#c99a5b",
      accentSoft: "rgba(201,154,91,0.27)",
      heading: "script",
      motif: "botanical",
      dark: false,
    },
    demo: d({
      titleTop: "Emna",
      titleBottom: "Youssef",
      venue: "The Residence",
      address: "Les Côtes de Carthage, Gammarth",
      city: "Tunis",
      dateISO: "2026-09-05T17:00:00+01:00",
      dateText: "Samedi 5 Septembre 2026",
      timeText: "17h00",
      message: "Un oui scellé au coucher du soleil, les pieds dans le sable et le ciel méditerranéen pour témoin.",
      note: "Cérémonie sur la plage · Tenue cocktail",
    }),
    mediaUrl: TUNISIA_MEDIA.beachWedding.video,
    mediaType: "video",
  },
  {
    slug: "jasmin-blanc",
    name: "Jasmin Blanc",
    category: "mariage",
    style: "Floral",
    price: 99,
    description:
      "Ivoire, sauge et jasmin. La douceur d'un mariage champêtre à Zaghouan avec photo de jardin.",
    design: {
      bg: "linear-gradient(170deg,#ffffff 0%,#f5f0e8 100%)",
      panel: "rgba(143,179,165,0.06)",
      ink: "#2d3748",
      muted: "rgba(45,55,72,0.6)",
      accent: "#8fb3a5",
      accentSoft: "rgba(143,179,165,0.25)",
      heading: "script",
      motif: "floral",
      dark: false,
    },
    demo: d({
      titleTop: "Nour",
      titleBottom: "Aziz",
      venue: "Dar Zaghouan",
      address: "Route de Zriba, Djebel Zaghouan",
      city: "Zaghouan",
      dateISO: "2026-06-13T18:30:00+01:00",
      dateText: "Samedi 13 Juin 2026",
      timeText: "18h30",
      note: "Cocktail au jardin · Tenue champêtre chic",
    }),
  },
  {
    slug: "mer-mediterranee",
    name: "Mer Méditerranée",
    category: "mariage",
    style: "Nautique",
    price: 129,
    description:
      "Bleu profond et blanc écume. Pour un mariage avec vue sur la Méditerranée.",
    design: {
      bg: "linear-gradient(160deg,#f7e7cf 0%,#ead8bf 50%,#d8bd94 100%)",
      panel: "rgba(255,250,242,0.44)",
      ink: "#3b2a1a",
      muted: "rgba(75,55,34,0.66)",
      accent: "#9b6f36",
      accentSoft: "rgba(155,111,54,0.28)",
      heading: "serif-alt",
      motif: "luxe",
      dark: false,
    },
    demo: d({
      titleTop: "Farah",
      titleBottom: "Anis",
      venue: "Villa Bleue",
      address: "Sidi Bou Saïd",
      city: "Tunis",
      dateISO: "2026-05-16T19:30:00+01:00",
      dateText: "Samedi 16 Mai 2026",
      timeText: "19h30",
      note: "Vue panoramique sur la mer",
    }),
    mediaUrl: TUNISIA_MEDIA.coupleBeach.video,
    mediaType: "video",
  },

  /* ─────────────────── FIANÇAILLES & HENNÉ ─────────────────── */
  {
    slug: "medina-henne",
    name: "Médina Tunis",
    category: "fiancailles-henne",
    style: "Patrimoine",
    price: 99,
    popular: true,
    description:
      "Terracotta, ocre et zellige de la Médina. Les motifs du henné avec photo de la Médina.",
    design: {
      bg: "linear-gradient(165deg,#8b5a3c 0%,#c97b5e 50%,#a65d42 100%)",
      panel: "rgba(255,255,255,0.06)",
      ink: "#ffffff",
      muted: "rgba(255,255,255,0.75)",
      accent: "#f5d4a3",
      accentSoft: "rgba(245,212,163,0.3)",
      heading: "serif-alt",
      motif: "zellige",
      dark: true,
    },
    demo: d({
      eyebrow: "Soirée du Henné",
      titleTop: "Rania",
      amp: "بنت",
      titleBottom: "Mahmoud",
      arabic: "ليلة الحنة",
      venue: "Dar Ben Gacem",
      address: "Rue du Pacha, Médina de Tunis",
      city: "Tunis",
      dateISO: "2026-08-20T20:30:00+01:00",
      dateText: "Jeudi 20 Août 2026",
      timeText: "20h30",
      message:
        "Nous vous invitons à partager la joie de notre soirée de henné, au rythme du malouf et des youyous.",
      note: "Tenue traditionnelle appréciée · Keswa & fouta",
    }),
  },
  {
    slug: "terracotta-doux",
    name: "Terracotta",
    category: "fiancailles-henne",
    style: "Moderne",
    price: 89,
    description:
      "Arche terracotta et tons sable. Un hommage aux paysages du Sud tunisien.",
    design: {
      bg: "linear-gradient(180deg,#fdf6f1 0%,#f2ded1 100%)",
      panel: "rgba(201,123,94,0.06)",
      ink: "#4b2f22",
      muted: "rgba(75,47,34,0.6)",
      accent: "#c97b5e",
      accentSoft: "rgba(201,123,94,0.26)",
      heading: "thin",
      motif: "arch",
      dark: false,
    },
    demo: d({
      eyebrow: "Fiançailles",
      titleTop: "Dorra",
      titleBottom: "Karim",
      arabic: "على بركة الله",
      venue: "Dar Hayet",
      address: "Route Touristique, Hammamet",
      city: "Hammamet",
      dateISO: "2026-03-28T17:00:00+01:00",
      dateText: "Samedi 28 Mars 2026",
      timeText: "17h00",
      message:
        "Dans l'intimité de nos familles, nous vous convions à célébrer nos fiançailles autour d'un thé.",
      note: "Réception intime · 60 invités",
    }),
  },

  /* Plus de templates... */
  {
    slug: "rose-champagne",
    name: "Rose Champagne",
    category: "bride-to-be",
    style: "Glamour",
    price: 79,
    popular: true,
    description: "Bulles dorées et rose poudré pour un EVJF à Sidi Bou Saïd.",
    design: {
      bg: "linear-gradient(170deg,#fffaf2 0%,#f7e7cf 60%,#efd5bd 100%)",
      panel: "rgba(255,250,242,0.52)",
      ink: "#4b3722",
      muted: "rgba(75,55,34,0.62)",
      accent: "#c99a5b",
      accentSoft: "rgba(201,154,91,0.3)",
      heading: "script",
      motif: "confetti",
      dark: false,
    },
    demo: d({
      eyebrow: "Bride to Be",
      titleTop: "Yasmine",
      amp: "is getting",
      titleBottom: "Married",
      arabic: "مبروك للعروسة",
      venue: "Rooftop La Villa Bleue",
      address: "Rue Hédi Zarrouk, Sidi Bou Saïd",
      city: "Tunis",
    }),
  },
  {
    slug: "nuage-bleu",
    name: "Nuage Bleu",
    category: "baby-shower",
    style: "Tendre",
    price: 69,
    description: "Ciel poudré et nuages pour l'arrivée d'un petit prince.",
    design: {
      bg: "linear-gradient(180deg,#f2f9ff 0%,#e8f4fc 100%)",
      panel: "rgba(74,141,184,0.05)",
      ink: "#1a3a52",
      muted: "rgba(26,58,82,0.6)",
      accent: "#4a8db8",
      accentSoft: "rgba(74,141,184,0.26)",
      heading: "script",
      motif: "moon",
      dark: false,
    },
    demo: d({
      eyebrow: "Baby Shower",
      titleTop: "Bienvenue",
      amp: "petit",
      titleBottom: "Adam",
      arabic: "مبروك المولود",
      venue: "Chez Leila",
      city: "Tunis",
    }),
  },
  {
    slug: "neon-nuit",
    name: "Néon Night",
    category: "soirees",
    style: "Club",
    price: 79,
    description: "Soirée branchée avec vidéo disco et lumières néon.",
    design: {
      bg: "radial-gradient(120% 100% at 80% 0%,#fff4df 0%,#e6c99b 55%,#d3a86f 100%)",
      panel: "rgba(255,250,242,0.4)",
      ink: "#3b2a1a",
      muted: "rgba(75,55,34,0.66)",
      accent: "#9b6f36",
      accentSoft: "rgba(155,111,54,0.3)",
      heading: "display",
      motif: "confetti",
      dark: false,
    },
    demo: d({
      eyebrow: "Private Party",
      titleTop: "Midnight",
      amp: "·",
      titleBottom: "Sessions",
      venue: "Le Plug",
      city: "Tunis",
    }),
    mediaUrl: TUNISIA_MEDIA.party.video,
    mediaType: "video",
  },
  {
    slug: "je-taime",
    name: "Je t'aime",
    category: "amour",
    style: "Déclaration",
    price: 49,
    popular: true,
    description: "Déclaration d'amour avec vue sur la mer.",
    design: {
      bg: "radial-gradient(120% 100% at 50% 0%,#c97b5e 0%,#a65d42 60%,#7a4230 100%)",
      panel: "rgba(255,255,255,0.07)",
      ink: "#ffffff",
      muted: "rgba(255,255,255,0.8)",
      accent: "#f5d4a3",
      accentSoft: "rgba(245,212,163,0.3)",
      heading: "script",
      motif: "heart",
      dark: true,
    },
    demo: d({
      eyebrow: "Pour toi",
      titleTop: "Je",
      amp: "t'",
      titleBottom: "aime",
      arabic: "نحبك برشة",
      venue: "Notre café de la Marsa",
      city: "La Marsa",
    }),
    mediaUrl: TUNISIA_MEDIA.coupleBeach.video,
    mediaType: "video",
  },

  /* ─────────────────── ÉVÉNEMENTS PRO (nouveau) ─────────────────── */
  {
    slug: "gala-noir-or",
    name: "Gala Noir & Or",
    category: "business",
    style: "Corporate Premium",
    price: 149,
    popular: true,
    description:
      "Noir profond et filet doré pour un gala, un lancement de marque ou une soirée VIP. Sobre, net, très haut de gamme.",
    design: {
      bg: "linear-gradient(160deg,#141110 0%,#241d18 55%,#141110 100%)",
      panel: "rgba(226,189,130,0.06)",
      ink: "#ffffff",
      muted: "rgba(255,255,255,0.7)",
      accent: "#e3c393",
      accentSoft: "rgba(227,195,147,0.24)",
      heading: "display",
      motif: "luxe",
      dark: true,
    },
    demo: d({
      eyebrow: "Vous êtes cordialement invité·e",
      titleTop: "Soirée",
      amp: "de",
      titleBottom: "Gala",
      arabic: "بكل تشريف",
      venue: "Four Seasons Gammarth",
      address: "Rue du Lac Constance",
      city: "Tunis",
      dateISO: "2026-11-14T20:00:00+01:00",
      dateText: "Samedi 14 Novembre 2026",
      timeText: "20h00",
      message: "Une soirée de prestige pour célébrer une nouvelle étape, entourés de nos partenaires et invités d'honneur.",
      note: "Tenue de soirée exigée · Badge à l'entrée",
    }),
  },
  {
    slug: "lancement-minimal",
    name: "Lancement Minimal",
    category: "business",
    style: "Minimaliste",
    price: 99,
    description:
      "Blanc, noir et un trait d'accent. Pour un lancement de produit, un séminaire ou un cocktail d'entreprise, à l'épure totale.",
    design: {
      bg: "linear-gradient(180deg,#ffffff 0%,#f4f1ec 100%)",
      panel: "rgba(20,17,16,0.04)",
      ink: "#171310",
      muted: "rgba(23,19,16,0.6)",
      accent: "#93672f",
      accentSoft: "rgba(147,103,47,0.18)",
      heading: "serif-alt",
      motif: "minimal",
      dark: false,
    },
    demo: d({
      eyebrow: "Save the date",
      titleTop: "Lancement",
      amp: "·",
      titleBottom: "2026",
      arabic: "",
      venue: "Le Cloître",
      address: "Les Berges du Lac 2",
      city: "Tunis",
      dateISO: "2026-04-09T18:30:00+01:00",
      dateText: "Jeudi 9 Avril 2026",
      timeText: "18h30",
      message: "Nous avons le plaisir de vous convier à la présentation de notre nouvelle collection, suivie d'un cocktail.",
      note: "RSVP avant le 1er avril · Parking sur place",
    }),
  },

  /* ─────────────────── BABY SHOWER (ajout) ─────────────────── */
  {
    slug: "rose-poudre",
    name: "Rose Poudré",
    category: "baby-shower",
    style: "Moderne",
    price: 69,
    popular: true,
    description:
      "Rose poudré, ivoire et filet doré fin, dans un tracé résolument minimal. Pour l'arrivée d'une petite princesse.",
    design: {
      bg: "linear-gradient(180deg,#fff6f4 0%,#fbe8e3 100%)",
      panel: "rgba(232,165,152,0.06)",
      ink: "#5c2f2a",
      muted: "rgba(92,47,42,0.6)",
      accent: "#e8a598",
      accentSoft: "rgba(232,165,152,0.28)",
      heading: "script",
      motif: "minimal",
      dark: false,
    },
    demo: d({
      eyebrow: "Baby Shower",
      titleTop: "Bienvenue",
      amp: "petite",
      titleBottom: "Lina",
      arabic: "مبروك المولودة",
      venue: "Chez Sarra",
      city: "La Marsa",
      dateISO: "2026-05-10T15:00:00+01:00",
      dateText: "Dimanche 10 Mai 2026",
      timeText: "15h00",
      note: "Goûter entre proches · Thème rose et doré",
    }),
  },

  /* ─────────────────── BRIDE TO BE (ajout) ─────────────────── */
  {
    slug: "blush-minimal",
    name: "Blush Minimal",
    category: "bride-to-be",
    style: "Minimaliste",
    price: 79,
    description:
      "Un EVJF épuré : ivoire, blush et une typographie fine. L'élégance discrète pour un brunch entre filles.",
    design: {
      bg: "linear-gradient(180deg,#fffaf7 0%,#f7e9e2 100%)",
      panel: "rgba(232,183,167,0.06)",
      ink: "#4b322a",
      muted: "rgba(75,50,42,0.6)",
      accent: "#c99a5b",
      accentSoft: "rgba(201,154,91,0.24)",
      heading: "thin",
      motif: "minimal",
      dark: false,
    },
    demo: d({
      eyebrow: "Bride to Be",
      titleTop: "Brunch",
      amp: "pour",
      titleBottom: "Nour",
      arabic: "ألف مبروك",
      venue: "La Badira",
      address: "Zone Touristique",
      city: "Hammamet",
      note: "Tenue blanche ou beige appréciée",
    }),
  },

  /* ─────────────────── AMOUR (ajout Saint-Valentin) ─────────────────── */
  {
    slug: "saint-valentin",
    name: "Saint-Valentin",
    category: "amour",
    style: "Valentine",
    price: 49,
    popular: true,
    description:
      "Rouge profond et or, pour une déclaration ou une soirée en amoureux le 14 février.",
    design: {
      bg: "radial-gradient(120% 100% at 50% 0%,#7a1f2b 0%,#5c1620 60%,#3d0f16 100%)",
      panel: "rgba(255,255,255,0.06)",
      ink: "#ffffff",
      muted: "rgba(255,255,255,0.78)",
      accent: "#e3c393",
      accentSoft: "rgba(227,195,147,0.28)",
      heading: "script",
      motif: "heart",
      dark: true,
    },
    demo: d({
      eyebrow: "14 Février",
      titleTop: "Ma",
      amp: "Saint",
      titleBottom: "Valentin",
      arabic: "قلبي معاك",
      venue: "Notre table habituelle",
      city: "Tunis",
      note: "Réservé rien que pour toi",
    }),
  },

  /* ─────────────────── SOIRÉES (ajout) ─────────────────── */
  {
    slug: "golden-hour",
    name: "Golden Hour",
    category: "soirees",
    style: "Sunset",
    price: 89,
    description:
      "Dégradé coucher de soleil, sable chaud et or. Pour un anniversaire en terrasse ou une fête de fin d'été.",
    design: {
      bg: "linear-gradient(165deg,#fdeecb 0%,#f2c896 45%,#d98f5a 100%)",
      panel: "rgba(255,250,242,0.3)",
      ink: "#3b2416",
      muted: "rgba(59,36,22,0.68)",
      accent: "#93672f",
      accentSoft: "rgba(147,103,47,0.26)",
      heading: "serif-alt",
      motif: "botanical",
      dark: false,
    },
    demo: d({
      eyebrow: "Anniversaire",
      titleTop: "Golden",
      amp: "·",
      titleBottom: "Hour",
      venue: "Rooftop El Menzah",
      city: "Tunis",
      note: "Dress code : tons dorés et terracotta",
    }),
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const getTemplate = (slug: string) => templates.find((t) => t.slug === slug);
export const templatesByCategory = (slug: string) =>
  templates.filter((t) => t.category === slug);
export const popularTemplates = () => templates.filter((t) => t.popular);
;
