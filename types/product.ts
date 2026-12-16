export type ProductCategory = string;

export type CategoryFilter = "All" | string;

export type ProductSize = "XS" | "S" | "M" | "L";

export type CurrencyCode = "USD" | "LKR";

export type OrderStatus =
  | "Order Placed"
  | "Atelier Tailoring"
  | "Packaging & QC"
  | "Dispatched"
  | "Delivered";

export interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  tag: string;
  subtitle: string;
  image: string;
  featured: boolean;
}

export interface Product {
  id: number;
  name: string;
  mobileName?: string;
  category: ProductCategory;
  price: number;
  priceLKR: number;
  fabric: string;
  description: string;
  image1: string;
  image2: string;
}

export interface CartItem extends Product {
  size: ProductSize;
  qty: number;
}

export interface StoryHighlight {
  id: string;
  label: string;
  title: string;
  caption: string;
  image: string;
  thumb: string;
  targetCategory: CategoryFilter;
}

export interface CustomerAccount {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
}

export type SnowIntensity = "gentle" | "festive" | "blizzard";

export interface AppSettings {
  christmasThemeEnabled: boolean;
  snowIntensity: SnowIntensity;
  showHolidayBanner: boolean;
  holidayBannerText: string;
}

export interface OrderTimelineEntry {
  status: OrderStatus;
  note: string;
  timestamp: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  phone: string;
  shippingAddress: string;
  items: CartItem[];
  totalUSD: number;
  status: OrderStatus;
  trackingCode: string;
  estimatedDelivery: string;
  createdAt: string;
  timeline: OrderTimelineEntry[];
}
