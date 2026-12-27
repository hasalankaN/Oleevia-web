export type ApiErrorCode =
  | "BAD_REQUEST"
  | "UNAUTHORIZED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "CONFLICT"
  | "TOO_MANY_REQUESTS"
  | "INTERNAL_SERVER_ERROR"
  | "NETWORK_ERROR"
  | "UNKNOWN"
  | (string & {});

export interface ApiErrorPayload {
  error: string;
  code: ApiErrorCode;
  details?: string[];
}

export interface DeletedResponse {
  deleted: true;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
}

export type CurrencyCode = "USD" | "LKR";

export type PaymentMethod =
  | "Cash on Delivery"
  | "Online Bank Transfer"
  | "Card";

export type OrderStatus =
  | "Order Placed"
  | "Atelier Tailoring"
  | "Packaging & QC"
  | "Dispatched"
  | "Delivered";

export type PaymentStatus =
  | "Pending Verification"
  | "Verified"
  | "Pay on Delivery"
  | "Paid"
  | "Rejected";

export type OrderDecision = "Pending" | "Accepted" | "Rejected";

export type SnowIntensity = "gentle" | "festive" | "blizzard";

export type AdminPrivilege =
  | "dashboard"
  | "categories"
  | "products"
  | "stock"
  | "orders"
  | "stories"
  | "app_management"
  | "customers"
  | "newsletter";

export type AdminRole = "Admin" | "Editor" | "Viewer";

export interface Product {
  id: number;
  name: string;
  mobileName: string | null;
  category: string;
  categoryId: string;
  price: number;
  priceLKR: number | null;
  fabric: string;
  description: string;
  image1: string;
  image2: string;
  galleryImages: string[];
  descriptionImages: string[];
  sizes: string[];
  stockBySize: Record<string, number>;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  tag: string;
  subtitle: string | null;
  image: string;
  featured: boolean;
  productCount?: number;
}

export interface Story {
  id: string;
  label: string;
  title: string;
  caption: string | null;
  image: string;
  thumb: string;
  targetCategory: string;
  createdAt: string;
  updatedAt: string;
}

export interface BankAccount {
  id: string;
  bankName: string;
  branch: string;
  accountName: string;
  accountNumber: string;
  notes: string | null;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  link?: string;
  active: boolean;
  order: number;
}

export interface AppSettings {
  christmasThemeEnabled: boolean;
  snowIntensity: SnowIntensity;
  showHolidayBanner: boolean;
  holidayBannerText: string;
  enabledPaymentMethods: PaymentMethod[];
  defaultCurrency: CurrencyCode;
  exchangeRateLKR: number;
  shippingThresholdUSD: number;
  heroSlides?: HeroSlide[];
  updatedAt: string;
  bankAccounts?: BankAccount[];
}

export interface OrderItem {
  productId: number;
  productName: string;
  image1: string;
  unitPriceUSD: number;
  unitPriceLKR: number;
  size: string;
  qty: number;
}

export interface OrderTimelineEntry {
  status: OrderStatus;
  note: string | null;
  timestamp: string;
}

export interface Order {
  id: string;
  customerId: string | null;
  customerName: string;
  customerEmail: string;
  phone: string;
  shippingAddress: string;
  items: OrderItem[];
  totalUSD: number;
  totalLKR: number;
  currency: CurrencyCode;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  orderDecision: OrderDecision;
  bankSlipImage: string | null;
  slipInspected: boolean;
  status: OrderStatus;
  trackingCode: string | null;
  estimatedDelivery: string | null;
  timeline: OrderTimelineEntry[];
  createdAt: string;
  updatedAt: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  address: string | null;
  createdAt: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  privileges: string[];
  status: string;
  lastLogin: string | null;
}

export interface AuthResponse<TUser> {
  user: TUser;
  token?: string;
  refreshToken?: string;
}
