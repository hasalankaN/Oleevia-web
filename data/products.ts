import type {
  CategoryItem,
  CustomerAccount,
  Order,
  OrderStatus,
  Product,
  ProductSize,
  StoryHighlight,
} from "@/types/product";

export const PRODUCT_SIZES: ProductSize[] = ["XS", "S", "M", "L"];

export const ORDER_STATUS_STEPS: OrderStatus[] = [
  "Order Placed",
  "Atelier Tailoring",
  "Packaging & QC",
  "Dispatched",
  "Delivered",
];

export const SHIPPING_THRESHOLD_USD = 150;

export const LKR_EXCHANGE_RATE = 300;

export const INITIAL_CATEGORIES: CategoryItem[] = [
  {
    id: "cat-evening",
    name: "Evening",
    slug: "evening",
    tag: "01 / Soirée",
    subtitle: "Floor-grazing satins & silk velvets crafted for candlelit soirées.",
    image:
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=85",
    featured: true,
  },
  {
    id: "cat-dresses",
    name: "Dresses",
    slug: "dresses",
    tag: "02 / Signature",
    subtitle: "Fluid bias-cut midis & bow-back dresses for effortless poise.",
    image:
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=800&q=85",
    featured: true,
  },
  {
    id: "cat-silk-sets",
    name: "Silk Sets",
    slug: "silk-sets",
    tag: "03 / Resort",
    subtitle: "Breathable Belgian linen & washed sand-silk separates.",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=85",
    featured: true,
  },
];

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
    galleryImages: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=85",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=700&q=85",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=700&q=85",
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=700&q=85",
    ],
    descriptionImages: [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=85",
    ],
    stockBySize: { XS: 4, S: 9, M: 7, L: 3 },
    sizes: ["XS", "S", "M", "L"],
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
    galleryImages: [
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=700&q=85",
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=85",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=85",
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=700&q=85",
    ],
    descriptionImages: [
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=900&q=85",
    ],
    stockBySize: { XS: 1, S: 2, M: 1, L: 0 },
    sizes: ["XS", "S", "M", "L"],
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
    galleryImages: [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=700&q=85",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=85",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=700&q=85",
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=85",
    ],
    stockBySize: { S: 6, M: 5, L: 4, XL: 3 },
    sizes: ["S", "M", "L", "XL"],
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
    galleryImages: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=85",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=85",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=700&q=85",
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=700&q=85",
    ],
    stockBySize: { XS: 0, S: 0, M: 0, L: 0 },
    sizes: ["XS", "S", "M", "L"],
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
    galleryImages: [
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=700&q=85",
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=85",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=700&q=85",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=85",
    ],
    stockBySize: { XS: 2, S: 5, M: 0, L: 2 },
    sizes: ["XS", "S", "M", "L"],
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
    galleryImages: [
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=700&q=85",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=85",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=700&q=85",
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=700&q=85",
    ],
    stockBySize: { "Free Size": 12 },
    sizes: ["Free Size"],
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
    galleryImages: [
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=700&q=85",
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=85",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=700&q=85",
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=700&q=85",
    ],
    stockBySize: { XS: 1, S: 1, M: 1 },
    sizes: ["XS", "S", "M"],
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
    galleryImages: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=85",
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=700&q=85",
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=700&q=85",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=85",
    ],
    stockBySize: { XS: 2, S: 4, M: 3, L: 2, XL: 2 },
    sizes: ["XS", "S", "M", "L", "XL"],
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
    caption: "Effortless A-line midis crafted with delicate shoulder ties.",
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

export const DEMO_CUSTOMERS: CustomerAccount[] = [
  {
    id: "cust-amaya",
    name: "Amaya Perera",
    email: "amaya@oleeviya.com",
    phone: "+94 77 482 1903",
    address: "42 Ward Place, Cinnamon Gardens, Colombo 07",
  },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: "OLV-2026-1042",
    customerName: "Amaya Perera",
    customerEmail: "amaya@oleeviya.com",
    phone: "+94 77 482 1903",
    shippingAddress: "42 Ward Place, Cinnamon Gardens, Colombo 07",
    items: [
      { ...PRODUCTS[0], size: "S", qty: 1 },
      { ...PRODUCTS[2], size: "M", qty: 1 },
    ],
    totalUSD: 340,
    paymentMethod: "Card",
    paymentStatus: "Paid",
    orderDecision: "Accepted",
    status: "Dispatched",
    trackingCode: "OLV-EXP-88421",
    estimatedDelivery: "Dec 18, 2026",
    createdAt: "2026-12-14 10:25 AM",
    timeline: [
      {
        status: "Order Placed",
        note: "Boutique parcel order confirmed.",
        timestamp: "Dec 14, 10:25 AM",
      },
      {
        status: "Atelier Tailoring",
        note: "Silk seams & ribbon finishes inspected.",
        timestamp: "Dec 14, 04:10 PM",
      },
      {
        status: "Packaging & QC",
        note: "Wrapped in signature blush silk tissue.",
        timestamp: "Dec 15, 11:00 AM",
      },
      {
        status: "Dispatched",
        note: "Handed over to Colombo Express Courier.",
        timestamp: "Dec 16, 09:15 AM",
      },
    ],
  },
  {
    id: "OLV-2026-1039",
    customerName: "Amaya Perera",
    customerEmail: "amaya@oleeviya.com",
    phone: "+94 77 482 1903",
    shippingAddress: "42 Ward Place, Cinnamon Gardens, Colombo 07",
    items: [{ ...PRODUCTS[1], size: "S", qty: 1 }],
    totalUSD: 260,
    paymentMethod: "Cash on Delivery",
    paymentStatus: "Pay on Delivery",
    orderDecision: "Accepted",
    status: "Delivered",
    trackingCode: "OLV-EXP-87910",
    estimatedDelivery: "Dec 10, 2026",
    createdAt: "2026-12-06 03:40 PM",
    timeline: [
      {
        status: "Order Placed",
        note: "Boutique parcel order confirmed.",
        timestamp: "Dec 06, 03:40 PM",
      },
      {
        status: "Atelier Tailoring",
        note: "Final pressing and quality check completed.",
        timestamp: "Dec 07, 01:20 PM",
      },
      {
        status: "Packaging & QC",
        note: "Prepared in gift box.",
        timestamp: "Dec 08, 09:45 AM",
      },
      {
        status: "Dispatched",
        note: "Out for delivery.",
        timestamp: "Dec 09, 08:30 AM",
      },
      {
        status: "Delivered",
        note: "Signed & delivered to recipient.",
        timestamp: "Dec 10, 02:15 PM",
      },
    ],
  },
  {
    id: "OLV-2026-1045",
    customerName: "Nethmi Jayawardena",
    customerEmail: "nethmi.j@example.com",
    phone: "+94 71 290 5541",
    shippingAddress: "18 Flower Road, Colombo 03",
    items: [{ ...PRODUCTS[4], size: "M", qty: 1 }],
    totalUSD: 210,
    paymentMethod: "Online Bank Transfer",
    paymentStatus: "Pending Verification",
    orderDecision: "Pending",
    bankSlipImage:
      "https://placehold.co/600x800/FAF5F3/59121C?text=Bank+Transfer+Slip%0AOLV-2026-1045%0A%24210.00",
    status: "Order Placed",
    trackingCode: "Pending Dispatch",
    estimatedDelivery: "Dec 20, 2026",
    createdAt: "2026-12-16 09:10 AM",
    timeline: [
      {
        status: "Order Placed",
        note: "Boutique parcel order confirmed. Bank transfer slip uploaded for verification.",
        timestamp: "Dec 16, 09:10 AM",
      },
    ],
  },
];
