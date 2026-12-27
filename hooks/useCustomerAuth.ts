"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { api, ApiError } from "@/utils/axios";
import type { Customer, Order } from "@/types/api";
import { WISHLIST_QUERY_KEY } from "@/hooks/useWishlist";

export const customerKeys = {
  all: ["customer"] as const,
  me: () => [...customerKeys.all, "me"] as const,
  orders: () => [...customerKeys.all, "orders"] as const,
  track: (orderId: string) => ["orders", "track", orderId.trim().toUpperCase()] as const,
};

export interface CustomerAuthResponse {
  user: Customer;
  token?: string;
}

export interface CustomerRegisterInput {
  name: string;
  email: string;
  password: string;
  phone?: string;
  address?: string;
}

export interface CustomerLoginInput {
  email: string;
  password: string;
}

export interface UpdateCustomerProfileInput {
  name?: string;
  phone?: string;
  address?: string;
}

export interface TrackOrderResponse {
  order: Order;
}

export function useTrackOrder(orderId: string, enablePolling = true) {
  const normalizedId = orderId.trim().toUpperCase();

  return useQuery<TrackOrderResponse, ApiError>({
    queryKey: customerKeys.track(normalizedId),
    queryFn: async () => {
      const { data } = await api.get<TrackOrderResponse>(
        `/orders/track/${encodeURIComponent(normalizedId)}`
      );
      return data;
    },
    enabled: normalizedId.length > 0,
    staleTime: 30_000,
    refetchInterval: enablePolling ? 60_000 : false,
    refetchIntervalInBackground: false,
  });
}

export function useCustomerMe() {
  return useQuery<Customer | null, ApiError>({
    queryKey: customerKeys.me(),
    queryFn: async () => {
      try {
        const { data } = await api.get<{ user: Customer }>("/auth/customer/me");
        return data.user;
      } catch (error) {
        if (error instanceof ApiError && error.isUnauthorized) {
          return null;
        }
        throw error;
      }
    },
    staleTime: 60_000,
    retry: false,
  });
}

export function useCustomerRegister() {
  const queryClient = useQueryClient();

  return useMutation<CustomerAuthResponse, ApiError, CustomerRegisterInput>({
    mutationFn: async (payload) => {
      const { data } = await api.post<CustomerAuthResponse>(
        "/auth/customer/register",
        payload
      );
      return data;
    },
    onSuccess: (data) => {
      queryClient.setQueryData(customerKeys.me(), data.user);
      queryClient.invalidateQueries({ queryKey: WISHLIST_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: customerKeys.orders() });
    },
  });
}

export function useCustomerLogin() {
  const queryClient = useQueryClient();

  return useMutation<CustomerAuthResponse, ApiError, CustomerLoginInput>({
    mutationFn: async (payload) => {
      const { data } = await api.post<CustomerAuthResponse>(
        "/auth/customer/login",
        payload
      );
      return data;
    },
    onSuccess: (data) => {
      queryClient.setQueryData(customerKeys.me(), data.user);
      queryClient.invalidateQueries({ queryKey: WISHLIST_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: customerKeys.orders() });
    },
  });
}

export function useCustomerLogout() {
  const queryClient = useQueryClient();

  return useMutation<void, ApiError, void>({
    mutationFn: async () => {
      await api.post("/auth/customer/logout");
    },
    onSuccess: () => {
      queryClient.setQueryData(customerKeys.me(), null);
      queryClient.removeQueries({ queryKey: customerKeys.orders() });
      queryClient.removeQueries({ queryKey: WISHLIST_QUERY_KEY });
    },
  });
}

export function useUpdateCustomerProfile() {
  const queryClient = useQueryClient();

  return useMutation<
    { user: Customer },
    ApiError,
    UpdateCustomerProfileInput
  >({
    mutationFn: async (payload) => {
      const { data } = await api.patch<{ user: Customer }>(
        "/auth/customer/me",
        payload
      );
      return data;
    },
    onSuccess: (data) => {
      queryClient.setQueryData(customerKeys.me(), data.user);
    },
  });
}

export function useCustomerOrders(enabled = true) {
  return useQuery<Order[], ApiError>({
    queryKey: customerKeys.orders(),
    queryFn: async () => {
      const { data } = await api.get<Order[] | { items?: Order[]; orders?: Order[] }>(
        "/customer/orders"
      );
      if (Array.isArray(data)) return data;
      return data.items ?? data.orders ?? [];
    },
    enabled,
    staleTime: 30_000,
  });
}
