import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import {
  DEMO_CUSTOMERS,
  INITIAL_CATEGORIES,
  INITIAL_ORDERS,
  LKR_EXCHANGE_RATE,
  PRODUCTS,
  STORY_HIGHLIGHTS,
} from "@/data/products";
import {
  getProductSizes,
  getProductStockMap,
  getSizeStock,
} from "@/lib/stock";
import type {
  AppSettings,
  BankAccountDetail,
  CartItem,
  CategoryFilter,
  CategoryItem,
  CurrencyCode,
  CustomerAccount,
  Order,
  OrderDecision,
  OrderStatus,
  PaymentMethod,
  PaymentStatus,
  Product,
  ProductSize,
  SizeStock,
  StoryHighlight,
} from "@/types/product";

interface PlaceOrderInput {
  customerName: string;
  customerEmail: string;
  phone: string;
  shippingAddress: string;
  paymentMethod: PaymentMethod;
  bankSlipImage?: string;
}

interface PlaceDirectOrderInput extends PlaceOrderInput {
  items: CartItem[];
}

export const DEFAULT_BANK_ACCOUNTS: BankAccountDetail[] = [
  {
    id: "bank-commercial",
    bankName: "Commercial Bank",
    branch: "Cinnamon Gardens",
    accountName: "Oleeviya Clothing (Pvt) Ltd",
    accountNumber: "8004 2190 44",
    notes: "Please use your name or Order ID as the transfer reference.",
    active: true,
  },
];

export const DEFAULT_ENABLED_PAYMENT_METHODS: PaymentMethod[] = [
  "Cash on Delivery",
  "Online Bank Transfer",
  "Card",
];

const INITIAL_APP_SETTINGS: AppSettings = {
  christmasThemeEnabled: true,
  snowIntensity: "festive",
  showHolidayBanner: true,
  holidayBannerText:
    "Merry Christmas & Season's Elegance — Complimentary Festive Gift Wrapping on Every Order",
  enabledPaymentMethods: DEFAULT_ENABLED_PAYMENT_METHODS,
  bankAccounts: DEFAULT_BANK_ACCOUNTS,
};

interface StorefrontState {
  // Dynamic Catalog, Categories, Stories & App Settings
  categories: CategoryItem[];
  products: Product[];
  stories: StoryHighlight[];
  appSettings: AppSettings;

  // Storefront Filters & UI
  activeCategory: CategoryFilter;
  searchQuery: string;
  currency: CurrencyCode;
  wishlistIds: number[];
  cart: CartItem[];
  isCartOpen: boolean;
  isWishlistOpen: boolean;
  quickViewProductId: number | null;
  activeStory: StoryHighlight | null;
  toastMessage: string | null;
  toastKey: number;

  // Customer Account & Order Tracking
  customerUser: CustomerAccount | null;
  registeredCustomers: CustomerAccount[];
  orders: Order[];

  // Storefront Actions
  setActiveCategory: (category: CategoryFilter) => void;
  setSearchQuery: (query: string) => void;
  toggleCurrency: () => void;
  openCart: () => void;
  closeCart: () => void;
  openWishlist: () => void;
  closeWishlist: () => void;
  openQuickView: (productId: number) => void;
  closeQuickView: () => void;
  openStory: (story: StoryHighlight) => void;
  closeStory: () => void;
  toggleWishlist: (productId: number) => void;
  addToCart: (productId: number, size: ProductSize) => void;
  updateCartQty: (index: number, delta: number) => void;
  clearCart: () => void;
  resetFilters: () => void;
  showToast: (message: string) => void;
  hideToast: () => void;

  // Customer Auth & Order Actions
  loginCustomer: (email: string, name?: string) => void;
  registerCustomer: (data: Omit<CustomerAccount, "id">) => void;
  logoutCustomer: () => void;
  placeOrder: (input: PlaceOrderInput) => Order | null;
  placeDirectOrder: (input: PlaceDirectOrderInput) => Order | null;

  // Admin Management Actions
  addCategory: (category: Omit<CategoryItem, "id" | "slug">) => void;
  updateCategory: (
    id: string,
    updates: Partial<Omit<CategoryItem, "id">>
  ) => void;
  deleteCategory: (id: string) => void;
  addProduct: (product: Omit<Product, "id">) => void;
  updateProduct: (id: number, updates: Partial<Omit<Product, "id">>) => void;
  deleteProduct: (id: number) => void;
  updateProductStock: (
    productId: number,
    stockBySize: SizeStock,
    sizes?: ProductSize[]
  ) => void;
  adjustProductSizeStock: (
    productId: number,
    size: ProductSize,
    delta: number
  ) => void;
  addStory: (story: Omit<StoryHighlight, "id">) => void;
  updateStory: (
    id: string,
    updates: Partial<Omit<StoryHighlight, "id">>
  ) => void;
  deleteStory: (id: string) => void;
  updateAppSettings: (updates: Partial<AppSettings>) => void;
  addBankAccount: (account: Omit<BankAccountDetail, "id">) => void;
  updateBankAccount: (
    id: string,
    updates: Partial<Omit<BankAccountDetail, "id">>
  ) => void;
  deleteBankAccount: (id: string) => void;
  updateOrderStatus: (
    orderId: string,
    status: OrderStatus,
    trackingCode?: string,
    note?: string
  ) => void;
  reviewOrderPayment: (
    orderId: string,
    decision: Exclude<OrderDecision, "Pending">,
    note?: string
  ) => void;
}

export function formatProductPrice(
  product: Product,
  currency: CurrencyCode
): string {
  if (currency === "LKR") {
    return `LKR ${product.priceLKR.toLocaleString()}`;
  }

  return `$${product.price}`;
}

export function formatRawAmount(
  usdAmount: number,
  currency: CurrencyCode
): string {
  if (currency === "LKR") {
    return `LKR ${(usdAmount * LKR_EXCHANGE_RATE).toLocaleString()}`;
  }

  return `$${usdAmount.toFixed(2)}`;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function formatNowTimestamp(): string {
  return new Date().toLocaleString("en-US", {
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getInitialPaymentStatus(method: PaymentMethod): PaymentStatus {
  if (method === "Online Bank Transfer") return "Pending Verification";
  if (method === "Card") return "Paid";

  return "Pay on Delivery";
}

export const useStorefrontStore = create<StorefrontState>()(
  persist(
    (set, get) => ({
      categories: INITIAL_CATEGORIES,
      products: PRODUCTS,
      stories: STORY_HIGHLIGHTS,
      appSettings: INITIAL_APP_SETTINGS,

      activeCategory: "All",
      searchQuery: "",
      currency: "USD",
      wishlistIds: [],
      cart: [],
      isCartOpen: false,
      isWishlistOpen: false,
      quickViewProductId: null,
      activeStory: null,
      toastMessage: null,
      toastKey: 0,

      customerUser: null,
      registeredCustomers: DEMO_CUSTOMERS,
      orders: INITIAL_ORDERS,

      setActiveCategory: (category) => set({ activeCategory: category }),

      setSearchQuery: (query) => set({ searchQuery: query }),

      toggleCurrency: () => {
        const nextCurrency: CurrencyCode =
          get().currency === "USD" ? "LKR" : "USD";
        const label = nextCurrency === "USD" ? "USD ($)" : "LKR (Rs)";

        set({ currency: nextCurrency });
        get().showToast(`Prices updated to ${label}`);
      },

      openCart: () => set({ isCartOpen: true, isWishlistOpen: false }),

      closeCart: () => set({ isCartOpen: false }),

      openWishlist: () => set({ isWishlistOpen: true, isCartOpen: false }),

      closeWishlist: () => set({ isWishlistOpen: false }),

      openQuickView: (productId) => set({ quickViewProductId: productId }),

      closeQuickView: () => set({ quickViewProductId: null }),

      openStory: (story) => set({ activeStory: story }),

      closeStory: () => set({ activeStory: null }),

      toggleWishlist: (productId) => {
        const current = get().wishlistIds;
        const exists = current.includes(productId);

        if (exists) {
          set({ wishlistIds: current.filter((id) => id !== productId) });
          get().showToast("Removed from your saved wishlist");
        } else {
          set({ wishlistIds: [...current, productId] });
          get().showToast("Saved to your Oleeviya wishlist");
        }
      },

      addToCart: (productId, size) => {
        const product = get().products.find((p) => p.id === productId);

        if (!product) return;

        const available = getSizeStock(product, size);

        if (available <= 0) {
          get().showToast(`${product.name} (Size ${size}) is out of stock`);

          return;
        }

        const currentCart = get().cart;
        const existingIndex = currentCart.findIndex(
          (item) => item.id === productId && item.size === size
        );

        if (existingIndex >= 0) {
          const currentQty = currentCart[existingIndex].qty;

          if (currentQty + 1 > available) {
            get().showToast(
              `Only ${available} piece(s) left in ${product.name} (Size ${size})`
            );

            return;
          }

          const updated = currentCart.map((item, idx) =>
            idx === existingIndex ? { ...item, qty: item.qty + 1 } : item
          );

          set({ cart: updated });
        } else {
          set({ cart: [...currentCart, { ...product, size, qty: 1 }] });
        }

        get().showToast(`Added ${product.name} (Size ${size}) to your bag`);
      },

      updateCartQty: (index, delta) => {
        const currentCart = get().cart;
        const target = currentCart[index];

        if (!target) return;

        if (delta > 0) {
          const product = get().products.find((p) => p.id === target.id);
          const available = product ? getSizeStock(product, target.size) : 0;

          if (target.qty + delta > available) {
            get().showToast(
              `Only ${available} piece(s) available in Size ${target.size}`
            );

            return;
          }
        }

        const updated = currentCart
          .map((item, idx) =>
            idx === index ? { ...item, qty: item.qty + delta } : item
          )
          .filter((item) => item.qty > 0);

        set({ cart: updated });
      },

      clearCart: () => set({ cart: [] }),

      resetFilters: () => set({ activeCategory: "All", searchQuery: "" }),

      showToast: (message) =>
        set((state) => ({
          toastMessage: message,
          toastKey: state.toastKey + 1,
        })),

      hideToast: () => set({ toastMessage: null }),

      // Customer Authentication (Optional)
      loginCustomer: (email, name) => {
        const normalizedEmail = email.trim().toLowerCase();
        const existing = get().registeredCustomers.find(
          (c) => c.email.toLowerCase() === normalizedEmail
        );

        if (existing) {
          set({ customerUser: existing });
          get().showToast(`Welcome back, ${existing.name}`);

          return;
        }

        const fallbackName =
          name?.trim() ||
          normalizedEmail.split("@")[0].replace(/[._-]/g, " ") ||
          "Oleeviya Guest";
        const newAccount: CustomerAccount = {
          id: `cust-${Date.now()}`,
          name: fallbackName,
          email: normalizedEmail,
          phone: "",
          address: "",
        };

        set((state) => ({
          customerUser: newAccount,
          registeredCustomers: [...state.registeredCustomers, newAccount],
        }));
        get().showToast(`Signed in as ${newAccount.name}`);
      },

      registerCustomer: (data) => {
        const normalizedEmail = data.email.trim().toLowerCase();
        const newAccount: CustomerAccount = {
          id: `cust-${Date.now()}`,
          name: data.name.trim(),
          email: normalizedEmail,
          phone: data.phone.trim(),
          address: data.address.trim(),
        };

        set((state) => ({
          customerUser: newAccount,
          registeredCustomers: [
            ...state.registeredCustomers.filter(
              (c) => c.email.toLowerCase() !== normalizedEmail
            ),
            newAccount,
          ],
        }));
        get().showToast(`Welcome to Oleeviya, ${newAccount.name}!`);
      },

      logoutCustomer: () => {
        set({ customerUser: null });
        get().showToast("Signed out of your account");
      },

      placeOrder: (input) => {
        const currentCart = get().cart;
        const currentProducts = get().products;

        if (currentCart.length === 0) return null;

        for (const item of currentCart) {
          const prod = currentProducts.find((p) => p.id === item.id);
          const available = prod ? getSizeStock(prod, item.size) : 0;

          if (available < item.qty) {
            get().showToast(
              `${item.name} (Size ${item.size}) only has ${available} left in stock`
            );

            return null;
          }
        }

        const totalUSD = currentCart.reduce(
          (sum, item) => sum + item.price * item.qty,
          0
        );
        const orderNum = Math.floor(1050 + Math.random() * 8900);
        const now = formatNowTimestamp();

        const newOrder: Order = {
          id: `OLV-2026-${orderNum}`,
          customerName: input.customerName.trim(),
          customerEmail: input.customerEmail.trim().toLowerCase(),
          phone: input.phone.trim(),
          shippingAddress: input.shippingAddress.trim(),
          items: currentCart,
          totalUSD,
          paymentMethod: input.paymentMethod,
          paymentStatus: getInitialPaymentStatus(input.paymentMethod),
          orderDecision: "Pending",
          bankSlipImage:
            input.paymentMethod === "Online Bank Transfer"
              ? input.bankSlipImage
              : undefined,
          status: "Order Placed",
          trackingCode: "Pending Atelier Dispatch",
          estimatedDelivery: "In 3–5 business days",
          createdAt: now,
          timeline: [
            {
              status: "Order Placed",
              note:
                input.paymentMethod === "Online Bank Transfer"
                  ? "Order placed with bank transfer slip. Awaiting admin verification."
                  : `Order placed via ${input.paymentMethod}. Awaiting admin confirmation.`,
              timestamp: now,
            },
          ],
        };

        const updatedProducts = currentProducts.map((prod) => {
          const orderedForProd = currentCart.filter((i) => i.id === prod.id);

          if (orderedForProd.length === 0) return prod;

          const nextStock = getProductStockMap(prod);

          for (const item of orderedForProd) {
            nextStock[item.size] = Math.max(
              0,
              nextStock[item.size] - item.qty
            );
          }

          return { ...prod, stockBySize: nextStock };
        });

        set((state) => ({
          orders: [newOrder, ...state.orders],
          products: updatedProducts,
          cart: [],
        }));

        get().showToast(`Order ${newOrder.id} placed successfully!`);

        return newOrder;
      },

      placeDirectOrder: (input) => {
        if (input.items.length === 0) return null;

        const currentProducts = get().products;

        for (const item of input.items) {
          const prod = currentProducts.find((p) => p.id === item.id);
          const available = prod ? getSizeStock(prod, item.size) : 0;

          if (available < item.qty) {
            get().showToast(
              `${item.name} (Size ${item.size}) only has ${available} left in stock`
            );

            return null;
          }
        }

        const totalUSD = input.items.reduce(
          (sum, item) => sum + item.price * item.qty,
          0
        );
        const orderNum = Math.floor(1050 + Math.random() * 8900);
        const now = formatNowTimestamp();

        const newOrder: Order = {
          id: `OLV-2026-${orderNum}`,
          customerName: input.customerName.trim(),
          customerEmail: input.customerEmail.trim().toLowerCase(),
          phone: input.phone.trim(),
          shippingAddress: input.shippingAddress.trim(),
          items: input.items,
          totalUSD,
          paymentMethod: input.paymentMethod,
          paymentStatus: getInitialPaymentStatus(input.paymentMethod),
          orderDecision: "Pending",
          bankSlipImage:
            input.paymentMethod === "Online Bank Transfer"
              ? input.bankSlipImage
              : undefined,
          status: "Order Placed",
          trackingCode: "Pending Atelier Dispatch",
          estimatedDelivery: "In 3–5 business days",
          createdAt: now,
          timeline: [
            {
              status: "Order Placed",
              note:
                input.paymentMethod === "Online Bank Transfer"
                  ? "Direct order placed with bank transfer slip. Awaiting admin verification."
                  : `Direct order placed via ${input.paymentMethod}. Awaiting admin confirmation.`,
              timestamp: now,
            },
          ],
        };

        const updatedProducts = currentProducts.map((prod) => {
          const orderedForProd = input.items.filter((i) => i.id === prod.id);

          if (orderedForProd.length === 0) return prod;

          const nextStock = getProductStockMap(prod);

          for (const item of orderedForProd) {
            nextStock[item.size] = Math.max(
              0,
              nextStock[item.size] - item.qty
            );
          }

          return { ...prod, stockBySize: nextStock };
        });

        set((state) => ({
          orders: [newOrder, ...state.orders],
          products: updatedProducts,
        }));

        get().showToast(`Order ${newOrder.id} placed successfully!`);

        return newOrder;
      },

      // Admin Category Management
      addCategory: (category) => {
        const newCategory: CategoryItem = {
          id: `cat-${Date.now()}`,
          slug: slugify(category.name),
          ...category,
        };

        set((state) => ({
          categories: [...state.categories, newCategory],
        }));
      },

      updateCategory: (id, updates) => {
        set((state) => {
          const oldCat = state.categories.find((c) => c.id === id);
          const nextCategories = state.categories.map((c) =>
            c.id === id
              ? {
                  ...c,
                  ...updates,
                  slug: updates.name ? slugify(updates.name) : c.slug,
                }
              : c
          );

          const nextProducts =
            oldCat && updates.name && updates.name !== oldCat.name
              ? state.products.map((p) =>
                  p.category === oldCat.name
                    ? { ...p, category: updates.name as string }
                    : p
                )
              : state.products;

          return { categories: nextCategories, products: nextProducts };
        });
      },

      deleteCategory: (id) => {
        set((state) => ({
          categories: state.categories.filter((c) => c.id !== id),
        }));
      },

      // Admin Product Management
      addProduct: (product) => {
        set((state) => {
          const maxId = state.products.reduce(
            (max, p) => (p.id > max ? p.id : max),
            0
          );
          const newProduct: Product = {
            ...product,
            id: maxId + 1,
          };

          return { products: [newProduct, ...state.products] };
        });
      },

      updateProduct: (id, updates) => {
        set((state) => ({
          products: state.products.map((p) =>
            p.id === id ? { ...p, ...updates } : p
          ),
        }));
      },

      deleteProduct: (id) => {
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
          wishlistIds: state.wishlistIds.filter((wid) => wid !== id),
          cart: state.cart.filter((item) => item.id !== id),
        }));
      },

      updateProductStock: (productId, stockBySize, sizes) => {
        const targetSizes =
          sizes && sizes.length > 0
            ? Array.from(new Set(sizes.map((s) => s.trim()).filter(Boolean)))
            : Object.keys(stockBySize)
                .map((s) => s.trim())
                .filter(Boolean);

        const sanitizedStock: SizeStock = {};

        for (const sz of targetSizes) {
          sanitizedStock[sz] = Math.max(0, Number(stockBySize[sz]) || 0);
        }

        set((state) => ({
          products: state.products.map((p) =>
            p.id === productId
              ? {
                  ...p,
                  sizes: targetSizes,
                  stockBySize: sanitizedStock,
                }
              : p
          ),
        }));
      },

      adjustProductSizeStock: (productId, size, delta) => {
        set((state) => ({
          products: state.products.map((p) => {
            if (p.id !== productId) return p;

            const currentSizes = getProductSizes(p);
            const nextSizes = currentSizes.includes(size)
              ? currentSizes
              : [...currentSizes, size];
            const current = getProductStockMap(p);

            return {
              ...p,
              sizes: nextSizes,
              stockBySize: {
                ...current,
                [size]: Math.max(0, (current[size] ?? 0) + delta),
              },
            };
          }),
        }));
      },

      // Admin Stories Management
      addStory: (story) => {
        const newStory: StoryHighlight = {
          id: `story-${Date.now()}`,
          ...story,
        };

        set((state) => ({
          stories: [newStory, ...state.stories],
        }));
      },

      updateStory: (id, updates) => {
        set((state) => ({
          stories: state.stories.map((s) =>
            s.id === id ? { ...s, ...updates } : s
          ),
        }));
      },

      deleteStory: (id) => {
        set((state) => ({
          stories: state.stories.filter((s) => s.id !== id),
        }));
      },

      // Admin App Management
      updateAppSettings: (updates) => {
        set((state) => ({
          appSettings: {
            ...state.appSettings,
            ...updates,
          },
        }));
      },

      addBankAccount: (account) => {
        const newAccount: BankAccountDetail = {
          id: `bank-${Date.now()}`,
          ...account,
        };

        set((state) => ({
          appSettings: {
            ...state.appSettings,
            bankAccounts: [
              ...(state.appSettings.bankAccounts ?? DEFAULT_BANK_ACCOUNTS),
              newAccount,
            ],
          },
        }));
      },

      updateBankAccount: (id, updates) => {
        set((state) => ({
          appSettings: {
            ...state.appSettings,
            bankAccounts: (
              state.appSettings.bankAccounts ?? DEFAULT_BANK_ACCOUNTS
            ).map((acc) => (acc.id === id ? { ...acc, ...updates } : acc)),
          },
        }));
      },

      deleteBankAccount: (id) => {
        set((state) => ({
          appSettings: {
            ...state.appSettings,
            bankAccounts: (
              state.appSettings.bankAccounts ?? DEFAULT_BANK_ACCOUNTS
            ).filter((acc) => acc.id !== id),
          },
        }));
      },

      // Admin Order Tracking Management
      updateOrderStatus: (orderId, status, trackingCode, note) => {
        const now = formatNowTimestamp();

        set((state) => ({
          orders: state.orders.map((order) => {
            if (order.id !== orderId) return order;

            if (
              order.paymentMethod === "Online Bank Transfer" &&
              order.orderDecision !== "Accepted" &&
              status !== "Order Placed"
            ) {
              return order;
            }

            const statusChanged = order.status !== status;
            const nextTimeline = statusChanged
              ? [
                  ...order.timeline,
                  {
                    status,
                    note: note?.trim() || `Order status updated to ${status}.`,
                    timestamp: now,
                  },
                ]
              : order.timeline;

            return {
              ...order,
              status,
              trackingCode:
                trackingCode !== undefined ? trackingCode : order.trackingCode,
              timeline: nextTimeline,
            };
          }),
        }));
      },

      reviewOrderPayment: (orderId, decision, note) => {
        const now = formatNowTimestamp();

        set((state) => ({
          orders: state.orders.map((order) => {
            if (order.id !== orderId) return order;

            if (
              decision === "Accepted" &&
              order.paymentMethod === "Online Bank Transfer" &&
              !order.bankSlipImage
            ) {
              return order;
            }

            let nextPaymentStatus: PaymentStatus = order.paymentStatus;

            if (decision === "Accepted") {
              nextPaymentStatus =
                order.paymentMethod === "Online Bank Transfer"
                  ? "Verified"
                  : order.paymentMethod === "Card"
                    ? "Paid"
                    : "Pay on Delivery";
            } else {
              nextPaymentStatus = "Rejected";
            }

            const nextStatus: OrderStatus =
              decision === "Accepted" && order.status === "Order Placed"
                ? "Atelier Tailoring"
                : order.status;

            const defaultNote =
              decision === "Accepted"
                ? order.paymentMethod === "Online Bank Transfer"
                  ? "Bank transfer slip verified and order accepted by admin."
                  : `Order accepted by admin (${order.paymentMethod}).`
                : "Order rejected by admin during payment/order review.";

            return {
              ...order,
              orderDecision: decision,
              paymentStatus: nextPaymentStatus,
              status: nextStatus,
              timeline: [
                ...order.timeline,
                {
                  status: nextStatus,
                  note: note?.trim() || defaultNote,
                  timestamp: now,
                },
              ],
            };
          }),
        }));
      },
    }),
    {
      name: "oleevia-storefront-v1",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        categories: state.categories,
        products: state.products,
        stories: state.stories,
        appSettings: state.appSettings,
        currency: state.currency,
        wishlistIds: state.wishlistIds,
        cart: state.cart,
        customerUser: state.customerUser,
        registeredCustomers: state.registeredCustomers,
        orders: state.orders,
      }),
    }
  )
);
