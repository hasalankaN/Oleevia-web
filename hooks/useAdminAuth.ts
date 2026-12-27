"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  adminApi,
  ApiError,
  setAdminAccessToken,
  setAdminRefreshToken,
} from "@/utils/axios";
import type { AdminPrivilege, AdminUser, Order } from "@/types/api";

export const adminKeys = {
  all: ["admin"] as const,
  me: () => [...adminKeys.all, "me"] as const,
  dashboard: () => [...adminKeys.all, "dashboard"] as const,
};

export interface AdminLoginInput {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface AdminLoginResponse {
  message?: string;
  idToken?: string;
  refreshToken?: string;
  expiresIn?: string;
  user: AdminUser;
}

export interface AdminDashboardKpis {
  totalRevenueUSD: number;
  totalOrders: number;
  activeOrders: number;
  pendingVerificationOrders: number;
  categoriesCount: number;
  productsCount: number;
  totalStockUnits: number;
  lowOrOutOfStockCount: number;
}

export interface AdminDashboardResponse {
  kpis: AdminDashboardKpis;
  recentOrders: Order[];
}

export function hasAdminPrivilege(
  user: AdminUser | null | undefined,
  privilege: AdminPrivilege
): boolean {
  if (!user) return false;
  if (user.role === "Admin") return true;
  return user.privileges.includes(privilege);
}

export function canAdminWrite(user: AdminUser | null | undefined): boolean {
  if (!user) return false;
  return user.role !== "Viewer";
}

export function useAdminMe() {
  return useQuery<AdminUser | null, ApiError>({
    queryKey: adminKeys.me(),
    queryFn: async () => {
      try {
        const { data } = await adminApi.get<{ user: AdminUser }>(
          "/admin/auth/me"
        );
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

export function useAdminLogin() {
  const queryClient = useQueryClient();

  return useMutation<AdminLoginResponse, ApiError, AdminLoginInput>({
    mutationFn: async (payload) => {
      const { data } = await adminApi.post<AdminLoginResponse>(
        "/admin/auth/login",
        payload
      );
      if (data.idToken) {
        setAdminAccessToken(data.idToken);
      }
      if (data.refreshToken) {
        setAdminRefreshToken(data.refreshToken);
      }
      return data;
    },
    onSuccess: (data) => {
      queryClient.setQueryData(adminKeys.me(), data.user);
    },
  });
}

export function useAdminLogout() {
  const queryClient = useQueryClient();

  return useMutation<void, ApiError, void>({
    mutationFn: async () => {
      await adminApi.post("/admin/auth/logout");
    },
    onSettled: () => {
      setAdminAccessToken(null);
      setAdminRefreshToken(null);
      queryClient.setQueryData(adminKeys.me(), null);
      queryClient.removeQueries({ queryKey: adminKeys.all });
    },
  });
}

export function useAdminDashboard(enabled = true) {
  return useQuery<AdminDashboardResponse, ApiError>({
    queryKey: adminKeys.dashboard(),
    queryFn: async () => {
      const { data } = await adminApi.get<AdminDashboardResponse>(
        "/admin/dashboard"
      );
      return data;
    },
    enabled,
    staleTime: 30_000,
  });
}
