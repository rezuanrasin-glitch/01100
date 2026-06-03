export interface JewelryProduct {
  id: string;
  title: string;
  category: 'Rings' | 'Necklaces' | 'Bracelets' | 'Earrings';
  collection: 'Luminance' | 'Modernist' | 'Ethereal' | 'Baroque';
  description: string;
  price: number;
  materials: string[];
  image: string;
  rating: number;
  reviewsCount: number;
  featured?: boolean;
}

export const PRODUCTS: JewelryProduct[] = [
  {
    id: "lum-solitaire-ring",
    title: "Celestial Solitaire Ring",
    category: "Rings",
    collection: "Luminance",
    description: "A signature multi-faceted round brilliant cut diamond claw-set in refined 18k gold. Engineered to catch ambient light from every imaginable angle.",
    price: 1850,
    materials: ["Yellow Gold", "White Gold", "Rose Gold", "Platinum"],
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=600",
    rating: 4.9,
    reviewsCount: 142,
    featured: true
  },
  {
    id: "eth-pearl-drops",
    title: "Ethereal Baroque Pearl Drops",
    category: "Earrings",
    collection: "Ethereal",
    description: "Luminous, organically shaped baroque freshwater pearls suspended from elegant, solid gold continuous thread hooks. No two pieces are ever alike.",
    price: 640,
    materials: ["Yellow Gold", "White Gold"],
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=600",
    rating: 4.8,
    reviewsCount: 89,
    featured: true
  },
  {
    id: "mod-tennis-necklace",
    title: "Aura Bespoke Tennis Necklace",
    category: "Necklaces",
    collection: "Modernist",
    description: "An unyielding, breathtaking stream of carefully hand-selected lab-grown VS1 clarity diamonds set in an ultra-low profile linear chain.",
    price: 3400,
    materials: ["White Gold", "Platinum"],
    image: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&q=80&w=600",
    rating: 5.0,
    reviewsCount: 64,
    featured: true
  },
  {
    id: "mod-chain-bracelet",
    title: "Metropolitan Link Cushion Bracelet",
    category: "Bracelets",
    collection: "Modernist",
    description: "Substantial architectural link segments displaying hand-burnished satin and mirror polished surfaces, locking with our signature sculptural clasp.",
    price: 890,
    materials: ["Yellow Gold", "White Gold", "Sterling Silver"],
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=600",
    rating: 4.7,
    reviewsCount: 51,
    featured: false
  },
  {
    id: "lum-emerald-pendant",
    title: "L'Émeraude Royale Pendant",
    category: "Necklaces",
    collection: "Luminance",
    description: "A jaw-dropping, vivid deep green octagonal emerald framed loosely by two micro-pavé halos on an extremely delicate 18k solid wheat chain.",
    price: 2100,
    materials: ["Yellow Gold", "Platinum"],
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=600",
    rating: 4.9,
    reviewsCount: 38,
    featured: true
  },
  {
    id: "eth-twist-band",
    title: "Helix Whisper Twist Stack Ring",
    category: "Rings",
    collection: "Ethereal",
    description: "A continuous, intricate double-stranded luxury band representing interconnected paths, perfect as an elegant singular statement or stacked.",
    price: 490,
    materials: ["Yellow Gold", "White Gold", "Rose Gold", "Platinum"],
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&q=80&w=600",
    rating: 4.6,
    reviewsCount: 97,
    featured: false
  },
  {
    id: "bar-heritage-studs",
    title: "Ancestral Gilded Star Studs",
    category: "Earrings",
    collection: "Baroque",
    description: "Hand-curved celestial stars holding a centralized sparkling diamond core, reflecting raw craftsmanship inspired by timeless Renaissance designs.",
    price: 520,
    materials: ["Yellow Gold", "Rose Gold"],
    image: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&q=80&w=600",
    rating: 4.8,
    reviewsCount: 43,
    featured: false
  },
  {
    id: "lum-gilded-chain",
    title: "Helios Substantial Herringbone",
    category: "Necklaces",
    collection: "Luminance",
    description: "An exceptionally sleek, high-polish liquid ribbon chain that rests perfectly flat against the collarbone, reflecting liquid sunlight with every movement.",
    price: 1150,
    materials: ["Yellow Gold", "Rose Gold"],
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=600",
    rating: 4.9,
    reviewsCount: 112,
    featured: false
  },
  {
    id: "pnk-morganite-ring",
    title: "Blush Aurora Morganite Ring",
    category: "Rings",
    collection: "Ethereal",
    description: "A pillow-cut oval morganite gem of a soft roseate pink hue, surrounded by a delicate double-halo of brilliant-cut pavé diamonds on a thin rose gold band.",
    price: 1390,
    materials: ["Rose Gold", "Yellow Gold"],
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=600",
    rating: 4.9,
    reviewsCount: 47,
    featured: true
  },
  {
    id: "pnk-blossom-bangle",
    title: "Rose Gold Empress Bangle",
    category: "Bracelets",
    collection: "Baroque",
    description: "A heavy, solid hinged bangle in 18k rose gold, detailed with hand-engraved blossom leaves and studded with microscopic conflict-free diamond accents.",
    price: 1550,
    materials: ["Rose Gold", "Yellow Gold", "Platinum"],
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=600",
    rating: 5.0,
    reviewsCount: 32,
    featured: true
  },
  {
    id: "pnk-cherry-pendant",
    title: "Blush Grace Tourmaline Pendant",
    category: "Necklaces",
    collection: "Ethereal",
    description: "An exquisite teardrop-cut pink tourmaline suspended from an 18k rose gold diamond-encrusted cap. A piece that speaks of subtle, elegant poise.",
    price: 1250,
    materials: ["Rose Gold", "White Gold"],
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=600",
    rating: 4.8,
    reviewsCount: 29,
    featured: false
  },
  {
    id: "pnk-rose-threaders",
    title: "Orchid Whisper Pearl Threaders",
    category: "Earrings",
    collection: "Luminance",
    description: "Luminous pink saltwater Akoya pearls elegantly balanced with solid gold chain threaders. Crafted to sway gently with your every movement.",
    price: 720,
    materials: ["Rose Gold", "White Gold"],
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=600",
    rating: 4.9,
    reviewsCount: 65,
    featured: true
  }
];

export const STORIES = [
  {
    id: "story-craft",
    title: "Architectural Precision",
    subtitle: "Made to last lifetimes, designed to feel weightless.",
    content: "Each piece created under the Grab What You Love moniker utilizes microscopic jewelry construction, hand-selected ethical stones, and 100% recycled precious metals. Our workshops refine raw gold and platinum with aerospace-grade calibration.",
    image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "story-origin",
    title: "Ethical Legacies",
    subtitle: "Conscious decisions behind radiating glimmers.",
    content: "We stand strictly against traditional soil displacement practices. Every single diamond we select can be certified from origin, using zero-carbon lab facilities or verified conflict-free environments, guaranteeing complete absolute transparency.",
    image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&q=80&w=600"
  }
];
