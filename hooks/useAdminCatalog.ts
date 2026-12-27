"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { adminApi, ApiError } from "@/utils/axios";
import { storefrontKeys } from "@/hooks/useStorefront";
import type {
  Category,
  DeletedResponse,
  Product,
  Story,
} from "@/types/api";

export const adminCatalogKeys = {
  categories: () => ["admin", "categories"] as const,
  products: (params?: AdminProductsParams) =>
    ["admin", "products", params ?? {}] as const,
  stock: (params?: AdminStockParams) =>
    ["admin", "stock", params ?? {}] as const,
  stories: () => ["admin", "stories"] as const,
};

export interface UploadImageResponse {
  url: string;
}

export interface CategoryInput {
  name: string;
  tag: string;
  subtitle?: string;
  image: string;
  featured?: boolean;
}

export interface AdminProductsParams {
  category?: string;
  search?: string;
  isActive?: boolean;
}

export interface ProductInput {
  name: string;
  mobileName?: string;
  category: string;
  price: number;
  priceLKR?: number;
  fabric?: string;
  description?: string;
  image1: string;
  image2?: string;
  galleryImages?: string[];
  descriptionImages?: string[];
  sizes?: string[];
  stockBySize?: Record<string, number>;
  isActive?: boolean;
}

export interface AdminStockParams {
  status?: "in_stock" | "low_stock" | "out_of_stock";
  search?: string;
}

export interface AdminStockResponse {
  items: Product[];
  summary: {
    inStock: number;
    lowStock: number;
    outOfStock: number;
  };
}

export type StockUpdateInput =
  | {
      productId: number;
      mode: "set";
      stockBySize: Record<string, number>;
    }
  | {
      productId: number;
      mode: "add";
      deltaBySize: Record<string, number>;
    };

export interface StoryInput {
  label: string;
  title: string;
  caption?: string;
  image: string;
  thumb: string;
  targetCategory?: string;
}

// Upload
export function useAdminUploadImage() {
  return useMutation<UploadImageResponse, ApiError, File>({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append("file", file);
      const { data } = await adminApi.post<UploadImageResponse>(
        "/admin/upload",
        formData,
        {
          headers: { "Content-Type": undefined },
        }
      );
      return data;
    },
  });
}

// Categories
export function useAdminCategories(enabled = true) {
  return useQuery<{ items: Category[] }, ApiError>({
    queryKey: adminCatalogKeys.categories(),
    queryFn: async () => {
      const { data } = await adminApi.get<{ items: Category[] }>(
        "/admin/categories"
      );
      return data;
    },
    enabled,
  });
}

export function useCreateCategory() {
  const queryClient = useQueryClient();
  return useMutation<{ category: Category }, ApiError, CategoryInput>({
    mutationFn: async (payload) => {
      const { data } = await adminApi.post<{ category: Category }>(
        "/admin/categories",
        payload
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminCatalogKeys.categories() });
      queryClient.invalidateQueries({ queryKey: storefrontKeys.all });
    },
  });
}

export function useUpdateCategory() {
  const queryClient = useQueryClient();
  return useMutation<
    { category: Category },
    ApiError,
    { id: string; payload: Partial<CategoryInput> }
  >({
    mutationFn: async ({ id, payload }) => {
      const { data } = await adminApi.patch<{ category: Category }>(
        `/admin/categories/${encodeURIComponent(id)}`,
        payload
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminCatalogKeys.categories() });
      queryClient.invalidateQueries({ queryKey: storefrontKeys.all });
    },
  });
}

export function useDeleteCategory() {
  const queryClient = useQueryClient();
  return useMutation<
    DeletedResponse,
    ApiError,
    { id: string; reassignTo?: string }
  >({
    mutationFn: async ({ id, reassignTo }) => {
      const { data } = await adminApi.delete<DeletedResponse>(
        `/admin/categories/${encodeURIComponent(id)}`,
        {
          params: reassignTo ? { reassignTo } : undefined,
        }
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminCatalogKeys.categories() });
      queryClient.invalidateQueries({ queryKey: ["admin", "products"] });
      queryClient.invalidateQueries({ queryKey: storefrontKeys.all });
    },
  });
}

// Products
export function useAdminProducts(params?: AdminProductsParams, enabled = true) {
  return useQuery<{ items: Product[]; total: number }, ApiError>({
    queryKey: adminCatalogKeys.products(params),
    queryFn: async () => {
      const { data } = await adminApi.get<{ items: Product[]; total: number }>(
        "/admin/products",
        { params }
      );
      return data;
    },
    enabled,
  });
}

export function useCreateProduct() {
  const queryClient = useQueryClient();
  return useMutation<{ product: Product }, ApiError, ProductInput>({
    mutationFn: async (payload) => {
      const { data } = await adminApi.post<{ product: Product }>(
        "/admin/products",
        payload
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "products"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "stock"] });
      queryClient.invalidateQueries({ queryKey: adminCatalogKeys.categories() });
      queryClient.invalidateQueries({ queryKey: storefrontKeys.all });
    },
  });
}

export function useUpdateProduct() {
  const queryClient = useQueryClient();
  return useMutation<
    { product: Product },
    ApiError,
    { id: number; payload: Partial<ProductInput> }
  >({
    mutationFn: async ({ id, payload }) => {
      const { data } = await adminApi.patch<{ product: Product }>(
        `/admin/products/${id}`,
        payload
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "products"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "stock"] });
      queryClient.invalidateQueries({ queryKey: storefrontKeys.all });
    },
  });
}

export function useDeleteProduct() {
  const queryClient = useQueryClient();
  return useMutation<DeletedResponse & { archived?: boolean }, ApiError, number>(
    {
      mutationFn: async (id) => {
        const { data } = await adminApi.delete<
          DeletedResponse & { archived?: boolean }
        >(`/admin/products/${id}`);
        return data;
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["admin", "products"] });
        queryClient.invalidateQueries({ queryKey: ["admin", "stock"] });
        queryClient.invalidateQueries({
          queryKey: adminCatalogKeys.categories(),
        });
        queryClient.invalidateQueries({ queryKey: storefrontKeys.all });
      },
    }
  );
}

// Stock
export function useAdminStock(params?: AdminStockParams, enabled = true) {
  return useQuery<AdminStockResponse, ApiError>({
    queryKey: adminCatalogKeys.stock(params),
    queryFn: async () => {
      const { data } = await adminApi.get<AdminStockResponse>("/admin/stock", {
        params,
      });
      return data;
    },
    enabled,
  });
}

export function useUpdateStock() {
  const queryClient = useQueryClient();
  return useMutation<{ product: Product }, ApiError, StockUpdateInput>({
    mutationFn: async ({ productId, ...body }) => {
      const { data } = await adminApi.patch<{ product: Product }>(
        `/admin/stock/${productId}`,
        body
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "stock"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "products"] });
      queryClient.invalidateQueries({ queryKey: storefrontKeys.all });
    },
  });
}

// Stories
export function useAdminStories(enabled = true) {
  return useQuery<{ items: Story[] }, ApiError>({
    queryKey: adminCatalogKeys.stories(),
    queryFn: async () => {
      const { data } = await adminApi.get<{ items: Story[] }>("/admin/stories");
      return data;
    },
    enabled,
  });
}

export function useCreateStory() {
  const queryClient = useQueryClient();
  return useMutation<{ story: Story }, ApiError, StoryInput>({
    mutationFn: async (payload) => {
      const { data } = await adminApi.post<{ story: Story }>(
        "/admin/stories",
        payload
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminCatalogKeys.stories() });
      queryClient.invalidateQueries({ queryKey: storefrontKeys.all });
    },
  });
}

export function useUpdateStory() {
  const queryClient = useQueryClient();
  return useMutation<
    { story: Story },
    ApiError,
    { id: string; payload: Partial<StoryInput> }
  >({
    mutationFn: async ({ id, payload }) => {
      const { data } = await adminApi.patch<{ story: Story }>(
        `/admin/stories/${encodeURIComponent(id)}`,
        payload
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminCatalogKeys.stories() });
      queryClient.invalidateQueries({ queryKey: storefrontKeys.all });
    },
  });
}

export function useDeleteStory() {
  const queryClient = useQueryClient();
  return useMutation<DeletedResponse, ApiError, string>({
    mutationFn: async (id) => {
      const { data } = await adminApi.delete<DeletedResponse>(
        `/admin/stories/${encodeURIComponent(id)}`
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminCatalogKeys.stories() });
      queryClient.invalidateQueries({ queryKey: storefrontKeys.all });
    },
  });
}
