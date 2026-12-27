import axios, {
  type AxiosError,
  type AxiosInstance,
  type InternalAxiosRequestConfig,
} from "axios";

import { ApiError, parseApiError } from "@/lib/api/errors";

export { ApiError, parseApiError, getApiErrorMessage } from "@/lib/api/errors";

export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL ??
  process.env.BASE_URL ??
  "http://localhost:3000/api"
).replace(/\/+$/, "");

let inMemoryAdminAccessToken: string | null = null;
let inMemoryAdminRefreshToken: string | null = null;
let onAdminAuthFailure: (() => void) | null = null;

export function setAdminAccessToken(token: string | null): void {
  inMemoryAdminAccessToken = token;
}

export function getAdminAccessToken(): string | null {
  return inMemoryAdminAccessToken;
}

export function setAdminRefreshToken(token: string | null): void {
  inMemoryAdminRefreshToken = token;
}

export function getAdminRefreshToken(): string | null {
  return inMemoryAdminRefreshToken;
}

export function setAdminAuthFailureHandler(handler: (() => void) | null): void {
  onAdminAuthFailure = handler;
}

function createBaseInstance(): AxiosInstance {
  return axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true,
    headers: {
      "Content-Type": "application/json",
    },
    timeout: 30_000,
  });
}

function normalizeError(error: unknown): ApiError {
  const parsed = parseApiError(error);
  if (parsed.isRateLimited) {
    return new ApiError(
      "Too many requests, try again shortly",
      429,
      "TOO_MANY_REQUESTS",
      parsed.details
    );
  }
  return parsed;
}

// Public + customer API instance
export const api: AxiosInstance = createBaseInstance();

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => Promise.reject(normalizeError(error))
);

// Admin API instance with queued single-flight refresh on 401
export const adminApi: AxiosInstance = createBaseInstance();

adminApi.interceptors.request.use((config) => {
  if (inMemoryAdminAccessToken) {
    config.headers.Authorization = `Bearer ${inMemoryAdminAccessToken}`;
  }
  return config;
});

interface RetriableRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

interface RefreshQueueItem {
  resolve: () => void;
  reject: (err: ApiError) => void;
}

let isRefreshing = false;
let refreshQueue: RefreshQueueItem[] = [];

function processRefreshQueue(error: ApiError | null): void {
  const pending = refreshQueue;
  refreshQueue = [];
  for (const item of pending) {
    if (error) {
      item.reject(error);
    } else {
      item.resolve();
    }
  }
}

function handleAdminSessionExpired(): void {
  setAdminAccessToken(null);
  setAdminRefreshToken(null);
  if (onAdminAuthFailure) {
    onAdminAuthFailure();
  }
  if (
    typeof window !== "undefined" &&
    !window.location.pathname.startsWith("/admin/login")
  ) {
    window.location.href = "/admin/login";
  }
}

adminApi.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as RetriableRequestConfig | undefined;
    const status = error.response?.status;
    const requestUrl = originalRequest?.url ?? "";
    const isAuthRefreshOrLogin =
      requestUrl.includes("/admin/auth/refresh") ||
      requestUrl.includes("/admin/auth/login");

    if (
      status !== 401 ||
      !originalRequest ||
      originalRequest._retry ||
      isAuthRefreshOrLogin
    ) {
      return Promise.reject(normalizeError(error));
    }

    originalRequest._retry = true;

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        refreshQueue.push({
          resolve: () => {
            resolve(adminApi(originalRequest));
          },
          reject: (queueError) => {
            reject(queueError);
          },
        });
      });
    }

    isRefreshing = true;

    try {
      const refreshToken = getAdminRefreshToken();
      const refreshResponse = await api.post<{
        idToken?: string;
        refreshToken?: string;
        token?: string;
      }>(
        "/admin/auth/refresh",
        refreshToken ? { refreshToken } : undefined
      );

      if (refreshResponse.data?.idToken) {
        setAdminAccessToken(refreshResponse.data.idToken);
      } else if (refreshResponse.data?.token) {
        setAdminAccessToken(refreshResponse.data.token);
      }
      if (refreshResponse.data?.refreshToken) {
        setAdminRefreshToken(refreshResponse.data.refreshToken);
      }

      processRefreshQueue(null);
      return adminApi(originalRequest);
    } catch (refreshError) {
      const normalized = normalizeError(refreshError);
      processRefreshQueue(normalized);
      handleAdminSessionExpired();
      return Promise.reject(normalized);
    } finally {
      isRefreshing = false;
    }
  }
);

export default api;
