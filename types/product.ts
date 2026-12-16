export type ProductCategory = "Dresses" | "Silk Sets" | "Evening";

export type CategoryFilter = "All" | ProductCategory;

export type ProductSize = "XS" | "S" | "M" | "L";

export type CurrencyCode = "USD" | "LKR";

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
