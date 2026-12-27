"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { api } from "@/utils/axios";

export const GUEST_WISHLIST_STORAGE_KEY = "oleeviya-guest-wishlist";
export const WISHLIST_QUERY_KEY = ["customer", "wishlist"] as const;

interface WishlistResponse {
  productIds: number[];
}

export function readGuestWishlist(): number[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(GUEST_WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return Array.from(
      new Set(
        parsed
          .map((item) => Number(item))
          .filter((n) => Number.isInteger(n) && n > 0)
      )
    ).slice(0, 500);
  } catch {
    return [];
  }
}

export function writeGuestWishlist(ids: number[]): void {
  if (typeof window === "undefined") return;
  const normalized = Array.from(new Set(ids)).slice(0, 500);
  window.localStorage.setItem(
    GUEST_WISHLIST_STORAGE_KEY,
    JSON.stringify(normalized)
  );
}

export function clearGuestWishlist(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(GUEST_WISHLIST_STORAGE_KEY);
}

export function useWishlist(isAuthenticated: boolean) {
  const queryClient = useQueryClient();
  const [guestIds, setGuestIds] = useState<number[]>([]);
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setGuestIds(readGuestWishlist());
  }, []);

  const wishlistQuery = useQuery<WishlistResponse>({
    queryKey: WISHLIST_QUERY_KEY,
    queryFn: async () => {
      const { data } = await api.get<WishlistResponse>("/customer/wishlist");
      return data;
    },
    enabled: isAuthenticated,
    staleTime: 60_000,
  });

  const saveMutation = useMutation<
    WishlistResponse,
    Error,
    number[],
    { previous?: WishlistResponse }
  >({
    mutationFn: async (productIds: number[]) => {
      const { data } = await api.put<WishlistResponse>("/customer/wishlist", {
        productIds: Array.from(new Set(productIds)).slice(0, 500),
      });
      return data;
    },
    onMutate: async (nextIds) => {
      await queryClient.cancelQueries({ queryKey: WISHLIST_QUERY_KEY });
      const previous = queryClient.getQueryData<WishlistResponse>(
        WISHLIST_QUERY_KEY
      );
      queryClient.setQueryData<WishlistResponse>(WISHLIST_QUERY_KEY, {
        productIds: nextIds,
      });
      return { previous };
    },
    onError: (_err, _nextIds, context) => {
      if (context?.previous) {
        queryClient.setQueryData(WISHLIST_QUERY_KEY, context.previous);
      }
    },
    onSuccess: (data) => {
      queryClient.setQueryData(WISHLIST_QUERY_KEY, data);
    },
  });

  const scheduleServerSync = useCallback(
    (nextIds: number[]) => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
      debounceTimerRef.current = setTimeout(() => {
        saveMutation.mutate(nextIds);
      }, 400);
    },
    [saveMutation]
  );

  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, []);

  const productIds = isAuthenticated
    ? wishlistQuery.data?.productIds ?? []
    : guestIds;

  const toggleWishlist = useCallback(
    (productId: number) => {
      const current = isAuthenticated
        ? queryClient.getQueryData<WishlistResponse>(WISHLIST_QUERY_KEY)
            ?.productIds ?? []
        : guestIds;

      const exists = current.includes(productId);
      const next = exists
        ? current.filter((id) => id !== productId)
        : [...current, productId].slice(0, 500);

      if (isAuthenticated) {
        queryClient.setQueryData<WishlistResponse>(WISHLIST_QUERY_KEY, {
          productIds: next,
        });
        scheduleServerSync(next);
      } else {
        setGuestIds(next);
        writeGuestWishlist(next);
      }
    },
    [guestIds, isAuthenticated, queryClient, scheduleServerSync]
  );

  const mergeGuestWishlist = useCallback(async () => {
    const localIds = readGuestWishlist();
    const { data: serverData } = await api.get<WishlistResponse>(
      "/customer/wishlist"
    );
    const merged = Array.from(
      new Set([...(serverData.productIds ?? []), ...localIds])
    ).slice(0, 500);

    if (localIds.length > 0) {
      const { data: updated } = await api.put<WishlistResponse>(
        "/customer/wishlist",
        { productIds: merged }
      );
      queryClient.setQueryData(WISHLIST_QUERY_KEY, updated);
      clearGuestWishlist();
      setGuestIds([]);
      return updated.productIds;
    }

    queryClient.setQueryData(WISHLIST_QUERY_KEY, serverData);
    return serverData.productIds;
  }, [queryClient]);

  const isInWishlist = useCallback(
    (productId: number) => productIds.includes(productId),
    [productIds]
  );

  return {
    productIds,
    isLoading: isAuthenticated ? wishlistQuery.isLoading : false,
    isError: isAuthenticated ? wishlistQuery.isError : false,
    isSaving: saveMutation.isPending,
    isInWishlist,
    toggleWishlist,
    mergeGuestWishlist,
    refetch: wishlistQuery.refetch,
  };
}
