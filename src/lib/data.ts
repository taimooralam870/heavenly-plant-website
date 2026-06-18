// ── Verified Working Image URLs ──────────────────────────────────
export const IMAGES = {
  hero: "/assets/hero-plants.jpg",
  bundle: "/assets/bundle.jpg",
};

// ── Products ─────────────────────────────────────────────────────
export type Product = {
  id: number;
  slug: string;
  name: string;
  botanical: string;
  price: number;
  oldPrice?: number;
  img: string;
  description: string;
  care: { light: string; water: string; difficulty: string };
  features: string[];
};

export const products: Product[] = [
  {
    id: 1,
    slug: "philodendron-verde",
    name: "Philodendron Verde",
    botanical: "Philodendron hederaceum",
    price: 48,
    oldPrice: 65,
    img: "/assets/images/111.png",
    description: "A lush, trailing beauty with glossy heart-shaped leaves. Perfect for shelves, hanging baskets, or climbing a moss pole. One of our easiest and most rewarding plants.",
    care: { light: "Medium to bright indirect", water: "Weekly", difficulty: "Easy" },
    features: ["Air-purifying", "Pet-friendly", "Fast grower"],
  },
  {
    id: 2,
    slug: "sansevieria-tall",
    name: "Sansevieria Tall",
    botanical: "Dracaena trifasciata",
    price: 56,
    oldPrice: 72,
    img: "/assets/images/112.png",
    description: "The ultimate low-maintenance plant. Its tall, sword-like leaves make a bold architectural statement while filtering toxins from the air day and night.",
    care: { light: "Low to bright indirect", water: "Every 2-3 weeks", difficulty: "Very Easy" },
    features: ["Air-purifying", "Drought tolerant", "Bedroom friendly"],
  },
  {
    id: 3,
    slug: "calathea-zebrina",
    name: "Calathea Zebrina",
    botanical: "Goeppertia zebrina",
    price: 62,
    oldPrice: 80,
    img: "/assets/images/113.png",
    description: "Renowned for its dramatically striped leaves that fold up at night. A living piece of art for any room that craves pattern and movement.",
    care: { light: "Medium indirect", water: "Keep soil moist", difficulty: "Moderate" },
    features: ["Non-toxic", "Prayer plant", "Humidity lover"],
  },
  {
    id: 4,
    slug: "fan-palm-mossy",
    name: "Fan Palm Mossy",
    botanical: "Livistona rotundifolia",
    price: 78,
    oldPrice: 99,
    img: "/assets/images/114.png",
    description: "A tropical showstopper with dramatic fan-shaped fronds. Instantly transforms any corner into a resort-style oasis. Delivered in a handcrafted mossy pot.",
    care: { light: "Bright indirect", water: "Weekly", difficulty: "Moderate" },
    features: ["Statement piece", "Tropical vibes", "Air-humidifying"],
  },
  {
    id: 5,
    slug: "emerald-ficus",
    name: "Emerald Ficus",
    botanical: "Ficus elastica 'Robusta'",
    price: 54,
    oldPrice: 68,
    img: "/assets/images/115.png",
    description: "Deep emerald leaves with a glossy, almost lacquered finish. This robust ficus is a sophisticated choice that rewards you with years of lush growth.",
    care: { light: "Bright indirect", water: "When top soil dries", difficulty: "Easy" },
    features: ["Air-purifying", "Long-lived", "Low shedding"],
  },
  {
    id: 6,
    slug: "tropical-aglaonema",
    name: "Tropical Aglaonema",
    botanical: "Aglaonema commutatum",
    price: 68,
    oldPrice: 85,
    img: "/assets/plant-6.jpg",
    description: "Vibrant variegated foliage in shades of green, pink and red. Outstanding in low-light conditions — the perfect desk companion or living room accent.",
    care: { light: "Low to medium", water: "Every 10 days", difficulty: "Easy" },
    features: ["Colorful foliage", "Low-light tolerant", "Compact size"],
  },
];

// ── Bundle Products (for "Pick 3") ──────────────────────────────
export const bundleProducts = products.slice(0, 4).map((p) => ({
  ...p,
  price: Math.round(p.price * 28), // Convert to AED-style pricing
}));

export const BUNDLE_PRICE = 3999;
export const MAX_ITEMS = 3;
