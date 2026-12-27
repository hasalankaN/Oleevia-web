"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { adminApi, api, ApiError } from "@/utils/axios";
import { storefrontKeys } from "@/hooks/useStorefront";
import type {
  AppSettings,
  BankAccount,
  CurrencyCode,
  Customer,
  DeletedResponse,
  HeroSlide,
  PaymentMethod,
  SnowIntensity,
} from "@/types/api";

export const adminMgmtKeys = {
  settings: () => ["admin", "settings"] as const,
  bankAccounts: () => ["admin", "bank-accounts"] as const,
  customers: (params?: AdminCustomersParams) =>
    ["admin", "customers", params ?? {}] as const,
  newsletter: () => ["admin", "newsletter"] as const,
};

export interface UpdateAppSettingsInput {
  christmasThemeEnabled?: boolean;
  snowIntensity?: SnowIntensity;
  showHolidayBanner?: boolean;
  holidayBannerText?: string;
  enabledPaymentMethods?: PaymentMethod[];
  defaultCurrency?: CurrencyCode;
  exchangeRateLKR?: number;
  shippingThresholdUSD?: number;
  heroSlides?: HeroSlide[];
}

export interface BankAccountInput {
  bankName: string;
  branch: string;
  accountName: string;
  accountNumber: string;
  notes?: string;
  active?: boolean;
}

export interface AdminCustomersParams {
  search?: string;
  page?: number;
  limit?: number;
}

export interface AdminCustomerRow extends Customer {
  orderCount: number;
  totalSpendUSD: number;
}

export interface AdminCustomersResponse {
  items: AdminCustomerRow[];
  total: number;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  createdAt: string;
}

export interface AdminNewsletterResponse {
  items: NewsletterSubscriber[];
  total: number;
}

export interface SubscribeNewsletterResponse {
  message: string;
  email: string;
  created: boolean;
}

// Settings
export function useAdminSettings(enabled = true) {
  return useQuery<AppSettings, ApiError>({
    queryKey: adminMgmtKeys.settings(),
    queryFn: async () => {
      const { data } = await adminApi.get<
        AppSettings | { appSettings: AppSettings }
      >("/admin/settings");
      return "appSettings" in data ? data.appSettings : data;
    },
    enabled,
  });
}

export function useUpdateAdminSettings() {
  const queryClient = useQueryClient();
  return useMutation<
    { appSettings: AppSettings },
    ApiError,
    UpdateAppSettingsInput
  >({
    mutationFn: async (payload) => {
      const { data } = await adminApi.patch<{ appSettings: AppSettings }>(
        "/admin/settings",
        payload
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminMgmtKeys.settings() });
      queryClient.invalidateQueries({ queryKey: storefrontKeys.settings() });
      queryClient.invalidateQueries({ queryKey: storefrontKeys.bootstrap() });
    },
  });
}

// Bank Accounts
export function useAdminBankAccounts(enabled = true) {
  return useQuery<{ items: BankAccount[] }, ApiError>({
    queryKey: adminMgmtKeys.bankAccounts(),
    queryFn: async () => {
      const { data } = await adminApi.get<{ items: BankAccount[] }>(
        "/admin/bank-accounts"
      );
      return data;
    },
    enabled,
  });
}

export function useCreateBankAccount() {
  const queryClient = useQueryClient();
  return useMutation<{ bankAccount: BankAccount }, ApiError, BankAccountInput>({
    mutationFn: async (payload) => {
      const { data } = await adminApi.post<{ bankAccount: BankAccount }>(
        "/admin/bank-accounts",
        payload
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminMgmtKeys.bankAccounts() });
      queryClient.invalidateQueries({ queryKey: storefrontKeys.settings() });
      queryClient.invalidateQueries({ queryKey: storefrontKeys.bootstrap() });
    },
  });
}

export function useUpdateBankAccount() {
  const queryClient = useQueryClient();
  return useMutation<
    { bankAccount: BankAccount },
    ApiError,
    { id: string; payload: Partial<BankAccountInput> }
  >({
    mutationFn: async ({ id, payload }) => {
      const { data } = await adminApi.patch<{ bankAccount: BankAccount }>(
        `/admin/bank-accounts/${encodeURIComponent(id)}`,
        payload
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminMgmtKeys.bankAccounts() });
      queryClient.invalidateQueries({ queryKey: storefrontKeys.settings() });
      queryClient.invalidateQueries({ queryKey: storefrontKeys.bootstrap() });
    },
  });
}

export function useDeleteBankAccount() {
  const queryClient = useQueryClient();
  return useMutation<DeletedResponse, ApiError, string>({
    mutationFn: async (id) => {
      const { data } = await adminApi.delete<DeletedResponse>(
        `/admin/bank-accounts/${encodeURIComponent(id)}`
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: adminMgmtKeys.bankAccounts() });
      queryClient.invalidateQueries({ queryKey: storefrontKeys.settings() });
      queryClient.invalidateQueries({ queryKey: storefrontKeys.bootstrap() });
    },
  });
}

// Customers
export function useAdminCustomers(
  params?: AdminCustomersParams,
  enabled = true
) {
  return useQuery<AdminCustomersResponse, ApiError>({
    queryKey: adminMgmtKeys.customers(params),
    queryFn: async () => {
      const { data } = await adminApi.get<AdminCustomersResponse>(
        "/admin/customers",
        { params }
      );
      return data;
    },
    enabled,
  });
}

// Newsletter (public + admin)
export function useSubscribeNewsletter() {
  return useMutation<SubscribeNewsletterResponse, ApiError, string>({
    mutationFn: async (email: string) => {
      const { data } = await api.post<SubscribeNewsletterResponse>(
        "/newsletter",
        { email }
      );
      return data;
    },
  });
}

export function useAdminNewsletter(enabled = true) {
  return useQuery<AdminNewsletterResponse, ApiError>({
    queryKey: adminMgmtKeys.newsletter(),
    queryFn: async () => {
      const { data } = await adminApi.get<AdminNewsletterResponse>(
        "/admin/newsletter"
      );
      return data;
    },
    enabled,
  });
}

export async function downloadNewsletterCsv(): Promise<void> {
  const response = await adminApi.get<Blob>("/admin/newsletter", {
    params: { format: "csv" },
    responseType: "blob",
  });
  const url = window.URL.createObjectURL(response.data);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", "newsletter-subscribers.csv");
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
}
