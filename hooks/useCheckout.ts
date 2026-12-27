"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AxiosProgressEvent } from "axios";

import { api, ApiError } from "@/utils/axios";
import { storefrontKeys } from "@/hooks/useStorefront";
import type { CurrencyCode, Order, PaymentMethod } from "@/types/api";

export interface PlaceOrderItemInput {
  productId: number;
  size: string;
  qty: number;
}

export interface PlaceOrderInput {
  customerName: string;
  customerEmail: string;
  phone: string;
  shippingAddress: string;
  paymentMethod: PaymentMethod;
  bankSlipImage?: string;
  currency: CurrencyCode;
  items: PlaceOrderItemInput[];
}

export interface PlaceOrderResponse {
  order: Order;
}

export interface UploadSlipResponse {
  url: string;
}

export function useUploadBankSlip(onProgress?: (percent: number) => void) {
  return useMutation<UploadSlipResponse, ApiError, File>({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append("file", file);

      try {
        const { data } = await api.post<UploadSlipResponse>(
          "/orders/upload-slip",
          formData,
          {
            headers: {
              "Content-Type": undefined,
            },
            onUploadProgress: (event: AxiosProgressEvent) => {
              if (!onProgress || !event.total) return;
              const percent = Math.round((event.loaded * 100) / event.total);
              onProgress(percent);
            },
          }
        );
        return data;
      } catch (error) {
        if (error instanceof ApiError && error.status === 413) {
          throw new ApiError(
            "File is too large. Please upload a JPEG, PNG, WebP, or PDF up to 5MB.",
            413,
            "BAD_REQUEST"
          );
        }
        throw error;
      }
    },
  });
}

export function usePlaceOrder() {
  const queryClient = useQueryClient();

  return useMutation<PlaceOrderResponse, ApiError, PlaceOrderInput>({
    mutationFn: async (payload: PlaceOrderInput) => {
      const { data } = await api.post<PlaceOrderResponse>("/orders", payload);
      return data;
    },
    onSuccess: () => {
      // Refresh storefront products & bootstrap so stock updates immediately
      queryClient.invalidateQueries({ queryKey: storefrontKeys.all });
    },
    onError: (error) => {
      // On stock conflict / 400 validation error, refresh product stock
      if (error.status === 400 || error.isConflict) {
        queryClient.invalidateQueries({ queryKey: storefrontKeys.all });
      }
    },
  });
}
