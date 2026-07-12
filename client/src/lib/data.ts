export type Category =
  | "Cleanser"
  | "Serum"
  | "Moisturizer"
  | "Sunscreen"
  | "Toner"
  | "Eye Cream";

export type SkinType = "Oily" | "Dry" | "Combination" | "Normal" | "Sensitive";
export type Concern = "Acne" | "Pigmentation" | "Aging" | "Dryness" | "Redness" | "Dullness";

export interface Brand {
  id: string;
  name: string;
  tagline: string;
  origin: string;
}

export interface Product {
  id: string;
  brandId: string;
  name: string;
  category: Category;
  price: number;
  rating: number;
  reviews: number;
  description: string;
  ingredients: string[];
  benefits: string[];
  skinTypes: SkinType[];
  concerns: Concern[];
  stock: number;
  hue: number; // 40-160 for image gradient
  isNew?: boolean;
  isBestseller?: boolean;
}

export const brands: Brand[] = [
  { id: "aurelia", name: "Aurelia", tagline: "Botanical science, luminous skin.", origin: "London" },
  { id: "kaiyo", name: "Kaiyō", tagline: "Japanese minimalism for daily rituals.", origin: "Kyoto" },
  { id: "verdant", name: "Verdant Apothecary", tagline: "Wild-harvested, deeply nourishing.", origin: "Portland" },
  { id: "lumen", name: "Lumen", tagline: "Clinically-inspired glow.", origin: "Paris" },
  { id: "orenda", name: "Orenda", tagline: "Adaptogenic skin rituals.", origin: "Copenhagen" },
  { id: "solstice", name: "Solstice", tagline: "Sun-forward, always kind.", origin: "Sydney" },
  { id: "mineral-house", name: "Mineral House", tagline: "Barrier-first formulations.", origin: "Seoul" },
  { id: "flora-note", name: "Flora Note", tagline: "Cold-pressed, small batch.", origin: "Provence" },
  { id: "north-terra", name: "North Terra", tagline: "Nordic actives, quiet luxury.", origin: "Reykjavík" },
];

const categories: Category[] = ["Cleanser", "Serum", "Moisturizer", "Sunscreen", "Toner", "Eye Cream"];

const namePools: Record<Category, string[]> = {
  Cleanser: ["Milk Cleanser", "Gel Cleanser", "Balm Cleanser", "Foam Wash", "Cream Cleanser", "Purifying Wash"],
  Serum: ["Radiance Serum", "Barrier Elixir", "Vitamin C Concentrate", "Retinol Renewal", "Niacinamide Fluid", "Peptide Repair"],
  Moisturizer: ["Daily Hydrator", "Overnight Cream", "Gel Cream", "Cloud Cream", "Rich Balm", "Ceramide Lotion"],
  Sunscreen: ["Mineral SPF 50", "Invisible Fluid SPF 40", "Glow Screen SPF 30", "Lightweight Shield SPF 45", "Tone-Up SPF 50", "Water Gel SPF 50"],
  Toner: ["Essence Water", "Hydrating Toner", "Balancing Mist", "Exfoliating Toner", "Rose Mist", "Prep Essence"],
  "Eye Cream": ["Eye Contour", "Bright Eye Cream", "Peptide Eye Balm", "Cooling Eye Gel", "Overnight Eye Repair", "Firming Eye Serum"],
};

const ingredientsPool = [
  "Niacinamide", "Hyaluronic Acid", "Squalane", "Vitamin C", "Retinal", "Peptides",
  "Centella Asiatica", "Green Tea", "Ceramides", "Bakuchiol", "Panthenol", "Allantoin",
  "Snow Mushroom", "Azelaic Acid", "Salicylic Acid", "Lactic Acid", "Rosehip Oil", "Jojoba Oil",
];

const benefitsPool = [
  "Hydrates and plumps", "Strengthens the skin barrier", "Brightens uneven tone",
  "Smooths fine lines", "Calms redness", "Refines pores",
  "Boosts natural radiance", "Restores overnight", "Improves elasticity",
];

const skinTypes: SkinType[] = ["Oily", "Dry", "Combination", "Normal", "Sensitive"];
const concerns: Concern[] = ["Acne", "Pigmentation", "Aging", "Dryness", "Redness", "Dullness"];

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

function pick<T>(rng: () => number, arr: T[], n: number): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, n);
}

function generateProducts(): Product[] {
  const list: Product[] = [];
  const rng = seeded(42);
  let idx = 0;
  for (const brand of brands) {
    for (const cat of categories) {
      const perCat = 1 + Math.floor(rng() * 2); // 1-2 per brand-cat
      for (let i = 0; i < perCat; i++) {
        idx++;
        const namePool = namePools[cat];
        const name = namePool[Math.floor(rng() * namePool.length)];
        const price = Math.round((22 + rng() * 108) * 2) / 2;
        const rating = Math.round((3.8 + rng() * 1.2) * 10) / 10;
        list.push({
          id: `p${idx}`,
          brandId: brand.id,
          name,
          category: cat,
          price,
          rating,
          reviews: 20 + Math.floor(rng() * 1200),
          description: `${brand.tagline} A refined ${cat.toLowerCase()} crafted with intention — light in feel, considered in formula, and quietly effective across daily rituals.`,
          ingredients: pick(rng, ingredientsPool, 4 + Math.floor(rng() * 3)),
          benefits: pick(rng, benefitsPool, 3),
          skinTypes: pick(rng, skinTypes, 2 + Math.floor(rng() * 2)),
          concerns: pick(rng, concerns, 1 + Math.floor(rng() * 3)),
          stock: Math.floor(rng() * 40) + 5,
          hue: 60 + Math.floor(rng() * 100),
          isNew: rng() > 0.85,
          isBestseller: rng() > 0.82,
        });
      }
    }
  }
  return list;
}

export const products: Product[] = generateProducts();

export const categoryList: Category[] = categories;
export const skinTypeList: SkinType[] = skinTypes;
export const concernList: Concern[] = concerns;

export function getBrand(id: string) {
  return brands.find((b) => b.id === id)!;
}
export function getProduct(id: string) {
  return products.find((p) => p.id === id);
}
export function relatedProducts(p: Product, n = 4) {
  return products.filter((x) => x.id !== p.id && x.category === p.category).slice(0, n);
}

// Demo testimonials
export const testimonials = [
  { name: "Elena M.", quote: "My skin feels genuinely calmer. The rituals feel like a small daily indulgence.", role: "Verified customer" },
  { name: "Priya S.", quote: "The quiz recommendations were spot on — I finally have a routine that works.", role: "Verified customer" },
  { name: "Marcus T.", quote: "Elegant packaging, thoughtful formulas. Nothing overpromised, everything delivered.", role: "Verified customer" },
];
