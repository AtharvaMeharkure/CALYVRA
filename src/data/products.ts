export interface ProductSize {
  ml: 10 | 20 | 60;
  price: number;
  stock: number;
}

export interface Product {
  slug: string;
  name: [string, string];
  cardTitle: string;
  tagline: string;
  description: string;
  story: string;
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
  image: string;
  photo: string;
  sizes: ProductSize[];
}

export const SHIPPING_CONFIG = {
  freeAbove: 999,
  fee: 79,
} as const;

export const DEFAULT_SIZES: ProductSize[] = [
  { ml: 10, price: 299, stock: 25 },
  { ml: 20, price: 499, stock: 25 },
  { ml: 60, price: 1199, stock: 15 },
];

export const PRODUCTS: Product[] = [
  {
    slug: 'gilded-queen',
    name: ['Gilded', 'Queen'],
    cardTitle: 'Queen of Hearts',
    tagline: 'She enters, the room adjusts.',
    description: 'Deep red florals over warm amber.',
    story:
      'A commanding floral-amber extrait built around crushed pink pepper, velvety damask rose, and molten ambergris warmth.',
    topNotes: ['Bergamot', 'Pink pepper', 'Plum'],
    heartNotes: ['Rose', 'Jasmine', 'Iris'],
    baseNotes: ['Amber', 'Vanilla', 'Musk'],
    image: '/images/gilded-queen.webp',
    photo: '/images/gilded-queen.webp',
    sizes: DEFAULT_SIZES.map((s) => ({ ...s })),
  },
  {
    slug: 'royal-aura',
    name: ['Royal', 'Aura'],
    cardTitle: 'King of Spades',
    tagline: 'Wear the crown quietly.',
    description: 'Golden woods with a royal amber trail.',
    story:
      'Spiced saffron and crisp green cardamom melt into burnished leather, Atlas cedar, and lingering resinous oud.',
    topNotes: ['Saffron', 'Cardamom', 'Apple'],
    heartNotes: ['Leather', 'Cedar', 'Rose'],
    baseNotes: ['Oud', 'Patchouli', 'Amber'],
    image: '/images/royal-aura.webp',
    photo: '/images/royal-aura.webp',
    sizes: DEFAULT_SIZES.map((s) => ({ ...s })),
  },
  {
    slug: 'velvet-joker',
    name: ['Velvet', 'Joker'],
    cardTitle: 'The Joker',
    tagline: 'Never the same twice.',
    description: 'Green freshness that turns unexpectedly smoky.',
    story:
      'Electric lime and crushed mint open bright before unfolding into cured tobacco leaf, wild fig, and smoky vetiver.',
    topNotes: ['Lime', 'Ginger', 'Mint'],
    heartNotes: ['Tobacco', 'Geranium', 'Fig'],
    baseNotes: ['Vetiver', 'Benzoin', 'Smoke'],
    image: '/images/velvet-joker.webp',
    photo: '/images/velvet-joker.webp',
    sizes: DEFAULT_SIZES.map((s) => ({ ...s })),
  },
  {
    slug: 'aqua-mystique',
    name: ['Aqua', 'Mystique'],
    cardTitle: 'Ace of Spades',
    tagline: 'Deep water, deeper secrets.',
    description: 'Cool aquatic air over driftwood.',
    story:
      'Mineral sea salt and Calabrian bergamot drift over white lily, wild sage, and sun-bleached coastal driftwood.',
    topNotes: ['Sea salt', 'Bergamot', 'Juniper'],
    heartNotes: ['Lily', 'Lavender', 'Sage'],
    baseNotes: ['Driftwood', 'Ambergris', 'Musk'],
    image: '/images/aqua-mystique.webp',
    photo: '/images/aqua-mystique.webp',
    sizes: DEFAULT_SIZES.map((s) => ({ ...s })),
  },
];

export function getFullName(product: Pick<Product, 'name'>): string {
  return product.name.join(' ').trim();
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function formatINR(amount: number): string {
  return '₹' + amount.toLocaleString('en-IN');
}
