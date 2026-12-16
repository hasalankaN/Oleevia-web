import { create } from "zustand";

import { LKR_EXCHANGE_RATE, PRODUCTS } from "@/data/products";
import type {
  CartItem,
  CategoryFilter,
  CurrencyCode,
  Product,
  ProductSize,
  StoryHighlight,
} from "@/types/product";

interface StorefrontState {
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

export const useStorefrontStore = create<StorefrontState>((set, get) => ({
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

  setActiveCategory: (category) => set({ activeCategory: category }),

  setSearchQuery: (query) => set({ searchQuery: query }),

  toggleCurrency: () => {
    const nextCurrency: CurrencyCode = get().currency === "USD" ? "LKR" : "USD";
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
    const product = PRODUCTS.find((p) => p.id === productId);

    if (!product) return;

    const currentCart = get().cart;
    const existingIndex = currentCart.findIndex(
      (item) => item.id === productId && item.size === size
    );

    if (existingIndex >= 0) {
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
    const updated = get()
      .cart.map((item, idx) =>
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
}));
