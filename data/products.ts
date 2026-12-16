import type { Product, ProductSize, StoryHighlight } from "@/types/product";

export const PRODUCT_SIZES: ProductSize[] = ["XS", "S", "M", "L"];

export const SHIPPING_THRESHOLD_USD = 150;

export const LKR_EXCHANGE_RATE = 300;

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "The Rosalie Silk Midi",
    category: "Dresses",
    price: 185,
    priceLKR: 55500,
    fabric: "100% Mulberry Silk Charmeuse",
    description:
      "Bias-cut for a fluid, luminous drape with delicate shoulder ties inspired by our signature ribbon bow motif.",
    image1:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=85",
    image2:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 2,
    name: "Celeste Draped Gown",
    category: "Evening",
    price: 260,
    priceLKR: 78000,
    fabric: "Heavyweight Italian Satin Crepe",
    description:
      "Floor-grazing evening silhouette featuring an understated cowl neckline and softly contoured waist.",
    image1:
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=700&q=85",
    image2:
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 3,
    name: "Amour Linen Lounge Set",
    mobileName: "Amour Linen Set",
    category: "Silk Sets",
    price: 155,
    priceLKR: 46500,
    fabric: "Belgian Flax Linen & Silk Blend",
    description:
      "Relaxed tailored vest paired with wide-leg pleated trousers for effortless daytime sophistication.",
    image1:
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=700&q=85",
    image2:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 4,
    name: "Camille Bow-Back Dress",
    mobileName: "Camille Bow Dress",
    category: "Dresses",
    price: 175,
    priceLKR: 52500,
    fabric: "Organic Cotton Poplin",
    description:
      "Crisp yet romantic A-line midi finished with an open back and hand-tied satin ribbon closure.",
    image1:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=700&q=85",
    image2:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 5,
    name: "Velour Bordeaux Slip",
    category: "Evening",
    price: 210,
    priceLKR: 63000,
    fabric: "French Silk Velvet",
    description:
      "Rich wine-burgundy slip dress crafted to catch evening candlelight with every graceful movement.",
    image1:
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=700&q=85",
    image2:
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 6,
    name: "Élan Pearl Co-Ord Set",
    mobileName: "Élan Pearl Co-Ord",
    category: "Silk Sets",
    price: 195,
    priceLKR: 58500,
    fabric: "Washed Sand-Silk Twill",
    description:
      "Fluid wrap blouse and bias-cut midi skirt designed to be worn together or styled separately.",
    image1:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=700&q=85",
    image2:
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 7,
    name: "Genevieve Pleated Midi",
    category: "Dresses",
    price: 190,
    priceLKR: 57000,
    fabric: "Chiffon Georgette",
    description:
      "Sunburst micro-pleats in warm blush tone with a delicate waist sash and flutter sleeves.",
    image1:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=85",
    image2:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 8,
    name: "Margaux Opera Dress",
    category: "Evening",
    price: 245,
    priceLKR: 73500,
    fabric: "Structured Silk Organza",
    description:
      "Sculpted sweetheart bodice with sheer organza sleeves for unforgettable occasion poise.",
    image1:
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=700&q=85",
    image2:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=85",
  },
];

export const STORY_HIGHLIGHTS: StoryHighlight[] = [
  {
    id: "new-in",
    label: "New In",
    title: "New Arrivals",
    caption:
      "Autumn / Winter Capsule '26 — Fluid mulberry silks and romantic bow-back silhouettes.",
    image:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=85",
    thumb:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=200&q=80",
    targetCategory: "All",
  },
  {
    id: "silk-edit",
    label: "Silk Edit",
    title: "Silk & Linen",
    caption:
      "Breathable Belgian flax linen & washed sand-silk sets for sunlit elegance.",
    image:
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=700&q=85",
    thumb:
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=200&q=80",
    targetCategory: "Silk Sets",
  },
  {
    id: "evening",
    label: "Evening",
    title: "Evening Soirée",
    caption:
      "Candlelit wine-burgundy velvets and floor-grazing Italian satin gowns.",
    image:
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=700&q=85",
    thumb:
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=200&q=80",
    targetCategory: "Evening",
  },
  {
    id: "dresses",
    label: "Dresses",
    title: "Everyday Dresses",
    caption:
      "Effortless A-line midis crafted with delicate shoulder ties.",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=700&q=85",
    thumb:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=200&q=80",
    targetCategory: "Dresses",
  },
  {
    id: "atelier",
    label: "Atelier",
    title: "Atelier Craft",
    caption:
      "Small-batch artisanal tailoring with French seams & pearl buttons.",
    image:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=700&q=85",
    thumb:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=200&q=80",
    targetCategory: "All",
  },
];

