export type ProductCategory = string;

export type CategoryFilter = "All" | string;

export type ProductSize = string;

export type SizeStock = Record<string, number>;

export type CurrencyCode = "USD" | "LKR";

export type OrderStatus =
  | "Order Placed"
  | "Atelier Tailoring"
  | "Packaging & QC"
  | "Dispatched"
  | "Delivered";

export type PaymentMethod =
  | "Cash on Delivery"
  | "Online Bank Transfer"
  | "Card";

export type PaymentStatus =
  | "Pending Verification"
  | "Verified"
  | "Pay on Delivery"
  | "Paid"
  | "Rejected";

export type OrderDecision = "Pending" | "Accepted" | "Rejected";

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
  galleryImages?: string[];
  descriptionImages?: string[];
  sizes?: ProductSize[];
  stockBySize?: SizeStock;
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

export interface BankAccountDetail {
  id: string;
  bankName: string;
  branch: string;
  accountName: string;
  accountNumber: string;
  notes?: string;
  active: boolean;
}

export interface AppSettings {
  christmasThemeEnabled: boolean;
  snowIntensity: SnowIntensity;
  showHolidayBanner: boolean;
  holidayBannerText: string;
  enabledPaymentMethods?: PaymentMethod[];
  bankAccounts?: BankAccountDetail[];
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
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  orderDecision: OrderDecision;
  bankSlipImage?: string;
  status: OrderStatus;
  trackingCode: string;
  estimatedDelivery: string;
  createdAt: string;
  timeline: OrderTimelineEntry[];
}
