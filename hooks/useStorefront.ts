"use client";

import { useQuery, type UseQueryOptions } from "@tanstack/react-query";

import { api } from "@/utils/axios";
import type {
  AppSettings,
  Category,
  Product,
  Story,
} from "@/types/api";

export interface StorefrontBootstrapResponse {
  categories: Category[];
  products: Product[];
  stories: Story[];
  appSettings: AppSettings;
}

export interface ProductListParams {
  category?: string;
  search?: string;
  inStockOnly?: boolean;
  page?: number;
  limit?: number;
}

export interface ProductListResponse {
  items: Product[];
  total: number;
  page: number;
  limit: number;
}

export interface CategoriesResponse {
  items: Category[];
}

export interface StoriesResponse {
  items: Story[];
}

export const storefrontKeys = {
  all: ["storefront"] as const,
  bootstrap: () => [...storefrontKeys.all, "bootstrap"] as const,
  products: (params?: ProductListParams) =>
    [...storefrontKeys.all, "products", params ?? {}] as const,
  categories: (featured?: boolean) =>
    [...storefrontKeys.all, "categories", { featured }] as const,
  stories: () => [...storefrontKeys.all, "stories"] as const,
  settings: () => [...storefrontKeys.all, "settings"] as const,
};

export function useBootstrap(
  options?: Omit<
    UseQueryOptions<StorefrontBootstrapResponse>,
    "queryKey" | "queryFn"
  >
) {
  return useQuery<StorefrontBootstrapResponse>({
    queryKey: storefrontKeys.bootstrap(),
    queryFn: async () => {
      const { data } = await api.get<StorefrontBootstrapResponse>(
        "/storefront/bootstrap"
      );
      return data;
    },
    staleTime: 60_000,
    ...options,
  });
}

export function useProducts(
  params?: ProductListParams,
  options?: Omit<UseQueryOptions<ProductListResponse>, "queryKey" | "queryFn">
) {
  const queryParams: Record<string, string | number | boolean> = {};
  if (params?.category && params.category !== "All") {
    queryParams.category = params.category;
  }
  if (params?.search && params.search.trim().length > 0) {
    queryParams.search = params.search.trim();
  }
  if (typeof params?.inStockOnly === "boolean") {
    queryParams.inStockOnly = params.inStockOnly;
  }
  if (typeof params?.page === "number") {
    queryParams.page = params.page;
  }
  if (typeof params?.limit === "number") {
    queryParams.limit = params.limit;
  }

  return useQuery<ProductListResponse>({
    queryKey: storefrontKeys.products(params),
    queryFn: async () => {
      const { data } = await api.get<ProductListResponse>("/products", {
        params: queryParams,
      });
      return data;
    },
    staleTime: 60_000,
    ...options,
  });
}

export function useCategories(
  featured?: boolean,
  options?: Omit<UseQueryOptions<CategoriesResponse>, "queryKey" | "queryFn">
) {
  return useQuery<CategoriesResponse>({
    queryKey: storefrontKeys.categories(featured),
    queryFn: async () => {
      const { data } = await api.get<CategoriesResponse>("/categories", {
        params: typeof featured === "boolean" ? { featured } : undefined,
      });
      return data;
    },
    staleTime: 60_000,
    ...options,
  });
}

export function useStories(
  options?: Omit<UseQueryOptions<StoriesResponse>, "queryKey" | "queryFn">
) {
  return useQuery<StoriesResponse>({
    queryKey: storefrontKeys.stories(),
    queryFn: async () => {
      const { data } = await api.get<StoriesResponse>("/stories");
      return data;
    },
    staleTime: 60_000,
    ...options,
  });
}

export function useSettings(
  options?: Omit<UseQueryOptions<AppSettings>, "queryKey" | "queryFn">
) {
  return useQuery<AppSettings>({
    queryKey: storefrontKeys.settings(),
    queryFn: async () => {
      const { data } = await api.get<AppSettings>("/settings");
      return data;
    },
    staleTime: 60_000,
    ...options,
  });
}
