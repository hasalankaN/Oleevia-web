"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { adminApi, ApiError } from "@/utils/axios";
import { adminKeys } from "@/hooks/useAdminAuth";
import { storefrontKeys } from "@/hooks/useStorefront";
import type {
  Order,
  OrderDecision,
  OrderStatus,
  PaymentMethod,
} from "@/types/api";

export const ORDER_STATUS_FLOW: OrderStatus[] = [
  "Order Placed",
  "Atelier Tailoring",
  "Packaging & QC",
  "Dispatched",
  "Delivered",
];

export function getAllowedNextStatuses(current: OrderStatus): OrderStatus[] {
  const index = ORDER_STATUS_FLOW.indexOf(current);
  if (index === -1) return ORDER_STATUS_FLOW;
  return ORDER_STATUS_FLOW.slice(index);
}

export const adminOrdersKeys = {
  all: ["admin", "orders"] as const,
  list: (params?: AdminOrdersParams) =>
    ["admin", "orders", params ?? {}] as const,
};

export interface AdminOrdersParams {
  status?: OrderStatus;
  decision?: OrderDecision;
  paymentMethod?: PaymentMethod;
  search?: string;
  page?: number;
  limit?: number;
}

export interface AdminOrdersResponse {
  items: Order[];
  total: number;
}

export interface ReviewOrderInput {
  orderId: string;
  decision: "Accepted" | "Rejected";
  slipInspected: boolean;
  note?: string;
}

export interface UpdateOrderStatusInput {
  orderId: string;
  status: OrderStatus;
  trackingCode?: string;
  estimatedDelivery?: string;
  note?: string;
}

export function useAdminOrders(params?: AdminOrdersParams, enabled = true) {
  return useQuery<AdminOrdersResponse, ApiError>({
    queryKey: adminOrdersKeys.list(params),
    queryFn: async () => {
      const { data } = await adminApi.get<AdminOrdersResponse>(
        "/admin/orders",
        { params }
      );
      return data;
    },
    enabled,
    staleTime: 15_000,
  });
}

export function useReviewOrder() {
  const queryClient = useQueryClient();

  return useMutation<{ order: Order }, ApiError, ReviewOrderInput>({
    mutationFn: async ({ orderId, ...body }) => {
      const { data } = await adminApi.patch<{ order: Order }>(
        `/admin/orders/${encodeURIComponent(orderId)}/review`,
        body
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminOrdersKeys.all });
      queryClient.invalidateQueries({ queryKey: adminKeys.dashboard() });
      queryClient.invalidateQueries({ queryKey: ["admin", "stock"] });
      queryClient.invalidateQueries({ queryKey: storefrontKeys.all });
    },
  });
}

export function useUpdateOrderStatus() {
  const queryClient = useQueryClient();

  return useMutation<{ order: Order }, ApiError, UpdateOrderStatusInput>({
    mutationFn: async ({ orderId, ...body }) => {
      const { data } = await adminApi.patch<{ order: Order }>(
        `/admin/orders/${encodeURIComponent(orderId)}/status`,
        body
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminOrdersKeys.all });
      queryClient.invalidateQueries({ queryKey: adminKeys.dashboard() });
    },
  });
}
