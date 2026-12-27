"use client";

import { useQuery, type UseQueryOptions } from "@tanstack/react-query";

import { api } from "@/utils/axios";
import type { Product } from "@/types/api";

export interface ProductDetailResponse {
  product: Product;
  related: Product[];
}

export const productDetailKey = (id: number | string) =>
  ["storefront", "product", Number(id)] as const;

export function getProductGalleryImages(product: Product): string[] {
  const base = [product.image1, product.image2, ...(product.galleryImages ?? [])]
    .map((src) => src.trim())
    .filter(Boolean);
  return Array.from(new Set(base)).slice(0, 6);
}

export function useProductDetail(
  id: number | string | null | undefined,
  options?: Omit<UseQueryOptions<ProductDetailResponse>, "queryKey" | "queryFn">
) {
  const numericId = Number(id);
  const isValidId = Number.isFinite(numericId) && numericId > 0;

  return useQuery<ProductDetailResponse>({
    queryKey: productDetailKey(numericId),
    queryFn: async () => {
      const { data } = await api.get<ProductDetailResponse>(
        `/products/${numericId}`
      );
      return data;
    },
    enabled: isValidId,
    staleTime: 60_000,
    ...options,
  });
}
