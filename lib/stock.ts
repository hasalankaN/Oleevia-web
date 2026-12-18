import type { Product, ProductSize, SizeStock } from "@/types/product";

export const DEFAULT_PRODUCT_SIZES: ProductSize[] = ["XS", "S", "M", "L"];

export const PRESET_SIZES: ProductSize[] = [
  "XS",
  "S",
  "M",
  "L",
  "XL",
  "XXL",
  "Free Size",
];

export const DEFAULT_SIZE_STOCK: SizeStock = {
  XS: 5,
  S: 8,
  M: 6,
  L: 4,
};

export const LOW_STOCK_THRESHOLD = 5;

export type StockStatus = "in_stock" | "low_stock" | "out_of_stock";

export function getProductSizes(product: Product): ProductSize[] {
  if (product.sizes && product.sizes.length > 0) {
    const cleaned = product.sizes.map((s) => s.trim()).filter(Boolean);

    if (cleaned.length > 0) {
      return Array.from(new Set(cleaned));
    }
  }

  if (product.stockBySize) {
    const keys = Object.keys(product.stockBySize)
      .map((s) => s.trim())
      .filter(Boolean);

    if (keys.length > 0) {
      return keys;
    }
  }

  return [...DEFAULT_PRODUCT_SIZES];
}

export function getProductStockMap(product: Product): SizeStock {
  const sizes = getProductSizes(product);
  const result: SizeStock = {};

  for (const size of sizes) {
    if (product.stockBySize && size in product.stockBySize) {
      result[size] = Math.max(0, Number(product.stockBySize[size]) || 0);
    } else if (!product.stockBySize) {
      result[size] = DEFAULT_SIZE_STOCK[size] ?? 5;
    } else {
      result[size] = 0;
    }
  }

  return result;
}

export function getSizeStock(product: Product, size: ProductSize): number {
  return getProductStockMap(product)[size] ?? 0;
}

export function getTotalStock(product: Product): number {
  const map = getProductStockMap(product);

  return Object.values(map).reduce((sum, qty) => sum + qty, 0);
}

export function getStockStatus(totalStock: number): StockStatus {
  if (totalStock <= 0) return "out_of_stock";
  if (totalStock <= LOW_STOCK_THRESHOLD) return "low_stock";

  return "in_stock";
}

export function getFirstAvailableSize(product: Product): ProductSize | null {
  const sizes = getProductSizes(product);
  const map = getProductStockMap(product);

  return sizes.find((size) => (map[size] ?? 0) > 0) ?? null;
}
