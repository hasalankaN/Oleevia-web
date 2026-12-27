"use client";

import React, { useState } from "react";
import { Plus, Search } from "lucide-react";

import { canAdminWrite, useAdminMe } from "@/hooks/useAdminAuth";
import { useAdminStock, useUpdateStock } from "@/hooks/useAdminCatalog";
import { AdminErrorInline } from "@/components/admin/AdminErrorInline";
import { useStorefrontStore } from "@/store/storefrontStore";
import { getApiErrorMessage } from "@/utils/axios";
import type { Product } from "@/types/api";

type StockFilter = "all" | "in_stock" | "low_stock" | "out_of_stock";

export function AdminStockView() {
  const { data: adminUser } = useAdminMe();
  const canWrite = canAdminWrite(adminUser);
  const showToast = useStorefrontStore((s) => s.showToast);

  const [status, setStatus] = useState<StockFilter>("all");
  const [search, setSearch] = useState("");
  const [draftByProduct, setDraftByProduct] = useState<
    Record<number, Record<string, number>>
  >({});

  const stockQuery = useAdminStock({
    status: status === "all" ? undefined : status,
    search: search.trim() || undefined,
  });
  const updateStockMutation = useUpdateStock();

  const summary = stockQuery.data?.summary ?? {
    inStock: 0,
    lowStock: 0,
    outOfStock: 0,
  };
  const items = stockQuery.data?.items ?? [];

  const getDraft = (product: Product): Record<string, number> => {
    return draftByProduct[product.id] ?? { ...product.stockBySize };
  };

  const setDraftValue = (product: Product, size: string, value: number) => {
    const next = Math.max(0, Math.floor(value) || 0);
    setDraftByProduct((prev) => ({
      ...prev,
      [product.id]: {
        ...getDraft(product),
        [size]: next,
      },
    }));
  };

  const handleSaveSet = async (product: Product) => {
    if (!canWrite) return;
    try {
      await updateStockMutation.mutateAsync({
        productId: product.id,
        mode: "set",
        stockBySize: getDraft(product),
      });
      showToast(`Stock updated for "${product.name}".`);
    } catch (err) {
      showToast(getApiErrorMessage(err));
    }
  };

  const handleQuickAdd = async (product: Product, size: string, delta: number) => {
    if (!canWrite) return;
    try {
      await updateStockMutation.mutateAsync({
        productId: product.id,
        mode: "add",
        deltaBySize: { [size]: delta },
      });
      showToast(`Added +${delta} to ${product.name} (${size}).`);
    } catch (err) {
      showToast(getApiErrorMessage(err));
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl text-burgundy">Stock Management</h1>
        <p className="mt-1 text-sm text-burgundy/70">
          Set exact inventory levels or quickly add stock per size.
        </p>
      </div>

      {/* Summary tiles */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { key: "all", label: "All Products", count: summary.inStock + summary.lowStock + summary.outOfStock },
          { key: "in_stock", label: "In Stock", count: summary.inStock },
          { key: "low_stock", label: "Low Stock (≤5)", count: summary.lowStock },
          { key: "out_of_stock", label: "Out of Stock", count: summary.outOfStock },
        ].map((tile) => (
          <button
            key={tile.key}
            type="button"
            onClick={() => setStatus(tile.key as StockFilter)}
            className={`rounded-2xl border p-4 text-left transition ${
              status === tile.key
                ? "border-burgundy bg-burgundy text-blush-100"
                : "border-burgundy/10 bg-white/80 text-burgundy hover:bg-blush-100/50"
            }`}
          >
            <p className="text-[11px] uppercase tracking-wider opacity-80">
              {tile.label}
            </p>
            <p className="mt-1 font-serif text-3xl font-semibold">
              {tile.count}
            </p>
          </button>
        ))}
      </div>

      <div className="relative rounded-2xl border border-burgundy/10 bg-white/80 p-4">
        <Search className="pointer-events-none absolute left-7 top-1/2 h-4 w-4 -translate-y-1/2 text-burgundy/40" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search product name..."
          className="w-full rounded-xl border border-burgundy/15 bg-white py-2 pl-9 pr-3 text-xs"
        />
      </div>

      {stockQuery.isError ? (
        <AdminErrorInline error={stockQuery.error} />
      ) : null}

      <div className="space-y-3">
        {stockQuery.isLoading ? (
          <p className="text-sm text-burgundy/60">Loading inventory...</p>
        ) : items.length === 0 ? (
          <p className="text-sm text-burgundy/60">No matching products.</p>
        ) : (
          items.map((product) => {
            const draft = getDraft(product);
            const sizes = product.sizes.length
              ? product.sizes
              : Object.keys(product.stockBySize ?? {});
            return (
              <div
                key={product.id}
                className="rounded-2xl border border-burgundy/10 bg-white/85 p-4 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={product.image1}
                      alt={product.name}
                      className="h-12 w-12 rounded-lg object-cover bg-blush-100"
                    />
                    <div>
                      <p className="font-serif text-lg text-burgundy">
                        {product.name}
                      </p>
                      <p className="text-[11px] text-burgundy/60">
                        {product.category}
                      </p>
                    </div>
                  </div>
                  {canWrite ? (
                    <button
                      type="button"
                      disabled={updateStockMutation.isPending}
                      onClick={() => handleSaveSet(product)}
                      className="rounded-lg bg-burgundy px-3.5 py-2 text-xs font-medium text-blush-100 disabled:opacity-50"
                    >
                      Save Stock
                    </button>
                  ) : null}
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-6">
                  {sizes.map((size) => (
                    <div
                      key={size}
                      className="rounded-xl border border-burgundy/10 bg-blush-50/40 p-2.5 text-xs"
                    >
                      <div className="mb-1 flex items-center justify-between">
                        <span className="font-semibold text-burgundy">
                          {size}
                        </span>
                        {canWrite ? (
                          <button
                            type="button"
                            onClick={() => handleQuickAdd(product, size, 5)}
                            className="inline-flex items-center gap-0.5 rounded bg-burgundy/10 px-1.5 py-0.5 text-[10px] font-medium text-burgundy hover:bg-burgundy/20"
                          >
                            <Plus className="h-2.5 w-2.5" />5
                          </button>
                        ) : null}
                      </div>
                      <input
                        type="number"
                        min="0"
                        step="1"
                        disabled={!canWrite}
                        value={draft[size] ?? 0}
                        onChange={(e) =>
                          setDraftValue(product, size, Number(e.target.value))
                        }
                        className="w-full rounded-lg border border-burgundy/20 bg-white px-2 py-1 disabled:opacity-60"
                      />
                    </div>
                  ))}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
