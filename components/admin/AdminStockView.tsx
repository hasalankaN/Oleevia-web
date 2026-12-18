"use client";

import React, { useState } from "react";

import Link from "next/link";

import {
  AlertTriangle,
  Boxes,
  CheckCircle2,
  Minus,
  PackagePlus,
  PackageX,
  Plus,
  Search,
  X,
} from "lucide-react";

import {
  PRESET_SIZES,
  getProductSizes,
  getProductStockMap,
  getStockStatus,
  getTotalStock,
} from "@/lib/stock";
import { useStorefrontStore } from "@/store/storefrontStore";
import type { Product, ProductSize, SizeStock } from "@/types/product";

type StockFilterTab = "All" | "In Stock" | "Low Stock" | "Out of Stock";

export function AdminStockView() {
  const products = useStorefrontStore((s) => s.products);
  const updateProductStock = useStorefrontStore((s) => s.updateProductStock);
  const adjustProductSizeStock = useStorefrontStore(
    (s) => s.adjustProductSizeStock
  );
  const showToast = useStorefrontStore((s) => s.showToast);

  const [search, setSearch] = useState("");
  const [filterTab, setFilterTab] = useState<StockFilterTab>("All");

  // Restock / Add Stock / Add Size Modal State
  const [restockProduct, setRestockProduct] = useState<Product | null>(null);
  const [restockMode, setRestockMode] = useState<"add" | "set">("add");
  const [draftSizes, setDraftSizes] = useState<ProductSize[]>([]);
  const [draftStock, setDraftStock] = useState<SizeStock>({});
  const [newSizeLabel, setNewSizeLabel] = useState("");

  const totalUnits = products.reduce((sum, p) => sum + getTotalStock(p), 0);
  const inStockCount = products.filter(
    (p) => getStockStatus(getTotalStock(p)) === "in_stock"
  ).length;
  const lowStockCount = products.filter(
    (p) => getStockStatus(getTotalStock(p)) === "low_stock"
  ).length;
  const outOfStockCount = products.filter(
    (p) => getStockStatus(getTotalStock(p)) === "out_of_stock"
  ).length;

  const filteredProducts = products.filter((p) => {
    const status = getStockStatus(getTotalStock(p));
    const matchesTab =
      filterTab === "All"
        ? true
        : filterTab === "In Stock"
          ? status === "in_stock"
          : filterTab === "Low Stock"
            ? status === "low_stock"
            : status === "out_of_stock";

    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase());

    return matchesTab && matchesSearch;
  });

  const buildDraftForMode = (
    productSizes: ProductSize[],
    product: Product,
    mode: "add" | "set"
  ): SizeStock => {
    const current = getProductStockMap(product);
    const next: SizeStock = {};

    for (const sz of productSizes) {
      next[sz] = mode === "add" ? 5 : (current[sz] ?? 0);
    }

    return next;
  };

  const openRestockModal = (product: Product, mode: "add" | "set") => {
    const itemSizes = getProductSizes(product);

    setRestockProduct(product);
    setRestockMode(mode);
    setDraftSizes(itemSizes);
    setDraftStock(buildDraftForMode(itemSizes, product, mode));
    setNewSizeLabel("");
  };

  const handleAddDraftSize = (label: string) => {
    const clean = label.trim();

    if (!clean) return;

    if (draftSizes.some((s) => s.toLowerCase() === clean.toLowerCase())) {
      showToast(`Size "${clean}" already exists on this item`);

      return;
    }

    setDraftSizes((prev) => [...prev, clean]);
    setDraftStock((prev) => ({ ...prev, [clean]: 5 }));
    setNewSizeLabel("");
  };

  const handleRemoveDraftSize = (label: string) => {
    if (draftSizes.length <= 1) {
      showToast("Product must keep at least one size");

      return;
    }

    setDraftSizes((prev) => prev.filter((s) => s !== label));
    setDraftStock((prev) => {
      const next = { ...prev };

      delete next[label];

      return next;
    });
  };

  const handleApplyRestock = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!restockProduct) return;

    if (restockMode === "add") {
      const current = getProductStockMap(restockProduct);
      const nextStock: SizeStock = {};

      for (const sz of draftSizes) {
        nextStock[sz] =
          (current[sz] ?? 0) + Math.max(0, Number(draftStock[sz]) || 0);
      }

      updateProductStock(restockProduct.id, nextStock, draftSizes);
      showToast(`Added stock to "${restockProduct.name}"`);
    } else {
      updateProductStock(restockProduct.id, draftStock, draftSizes);
      showToast(`Updated stock levels for "${restockProduct.name}"`);
    }

    setRestockProduct(null);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.26em] text-blush-400 font-semibold">
            Inventory Control
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-burgundy mt-1">
            Stock Management
          </h1>
          <p className="text-xs sm:text-sm text-burgundy/70 mt-1">
            View live inventory levels, add separate custom sizes per item,
            monitor low or out-of-stock pieces, and restock anytime.
          </p>
        </div>

        <Link
          href="/admin/products"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-blush-100 border border-burgundy/15 text-xs uppercase tracking-[0.18em] font-medium text-burgundy hover:bg-burgundy hover:text-blush-100 transition shrink-0"
        >
          <span>Manage Products</span>
        </Link>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 sm:p-5 rounded-2xl bg-blush-100/70 border border-burgundy/10 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-[0.2em] text-burgundy/70 font-medium">
              Total Units
            </span>
            <Boxes className="w-4 h-4 text-burgundy" />
          </div>
          <p className="font-serif text-3xl text-burgundy">{totalUnits}</p>
          <p className="text-[11px] text-burgundy/65">
            Across {products.length} products
          </p>
        </div>

        <button
          type="button"
          onClick={() => setFilterTab("In Stock")}
          className="text-left p-4 sm:p-5 rounded-2xl bg-blush-100/70 border border-burgundy/10 hover:border-burgundy/35 transition space-y-2"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-[0.2em] text-burgundy/70 font-medium">
              In Stock
            </span>
            <CheckCircle2 className="w-4 h-4 text-emerald-700" />
          </div>
          <p className="font-serif text-3xl text-burgundy">{inStockCount}</p>
          <p className="text-[11px] text-burgundy/65">Healthy inventory</p>
        </button>

        <button
          type="button"
          onClick={() => setFilterTab("Low Stock")}
          className="text-left p-4 sm:p-5 rounded-2xl bg-amber-50/70 border border-amber-200 hover:border-amber-400 transition space-y-2"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-[0.2em] text-amber-800 font-medium">
              Low Stock
            </span>
            <AlertTriangle className="w-4 h-4 text-amber-700" />
          </div>
          <p className="font-serif text-3xl text-amber-900">{lowStockCount}</p>
          <p className="text-[11px] text-amber-800/80">1–5 units left</p>
        </button>

        <button
          type="button"
          onClick={() => setFilterTab("Out of Stock")}
          className="text-left p-4 sm:p-5 rounded-2xl bg-red-50/70 border border-red-200 hover:border-red-400 transition space-y-2"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-[0.2em] text-red-800 font-medium">
              Out of Stock
            </span>
            <PackageX className="w-4 h-4 text-red-700" />
          </div>
          <p className="font-serif text-3xl text-red-900">{outOfStockCount}</p>
          <p className="text-[11px] text-red-800/80">Needs restock</p>
        </button>
      </div>

      {/* Search & Status Filters */}
      <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-burgundy/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products or category..."
            className="w-full pl-10 pr-4 py-2.5 rounded-full bg-blush-100/70 border border-burgundy/15 text-sm text-burgundy placeholder-burgundy/45 focus:outline-none focus:border-burgundy"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0">
          {(
            ["All", "In Stock", "Low Stock", "Out of Stock"] as StockFilterTab[]
          ).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilterTab(tab)}
              className={`shrink-0 px-4 py-2 rounded-full text-xs uppercase tracking-widest font-medium transition ${
                filterTab === tab
                  ? "bg-burgundy text-blush-100"
                  : "bg-blush-100/70 text-burgundy border border-burgundy/15"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Inventory Cards List */}
      {filteredProducts.length === 0 ? (
        <div className="p-10 rounded-3xl bg-blush-100/50 border border-burgundy/10 text-center text-sm text-burgundy/70">
          No products match the selected stock filter.
        </div>
      ) : (
        <div className="space-y-4">
          {filteredProducts.map((product) => {
            const itemSizes = getProductSizes(product);
            const stockMap = getProductStockMap(product);
            const total = getTotalStock(product);
            const status = getStockStatus(total);

            return (
              <div
                key={product.id}
                className="p-4 sm:p-5 rounded-3xl bg-blush-100/60 border border-burgundy/10 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
              >
                {/* Product Identity */}
                <div className="flex items-center gap-4 min-w-0 lg:w-72">
                  <img
                    src={product.image1}
                    alt={product.name}
                    className="w-16 h-20 rounded-2xl object-cover bg-blush-200 shrink-0"
                  />
                  <div className="min-w-0 space-y-1">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-blush-400 font-semibold block">
                      {product.category}
                    </span>
                    <h2 className="font-serif text-xl text-burgundy leading-tight truncate">
                      {product.name}
                    </h2>
                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-semibold border ${
                          status === "out_of_stock"
                            ? "bg-red-50 text-red-800 border-red-200"
                            : status === "low_stock"
                              ? "bg-amber-50 text-amber-800 border-amber-200"
                              : "bg-emerald-50 text-emerald-800 border-emerald-200"
                        }`}
                      >
                        {status === "out_of_stock"
                          ? "Out of Stock"
                          : status === "low_stock"
                            ? `Low Stock (${total})`
                            : `In Stock (${total})`}
                      </span>
                      <span className="text-[10px] text-burgundy/60">
                        {itemSizes.length}{" "}
                        {itemSizes.length === 1 ? "size" : "sizes"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Per-Size Live Controls (Dynamic per item) */}
                <div className="flex flex-wrap gap-2.5 flex-1">
                  {itemSizes.map((size) => {
                    const qty = stockMap[size] ?? 0;

                    return (
                      <div
                        key={size}
                        className={`min-w-[116px] flex-1 p-2.5 rounded-2xl border flex flex-col items-center justify-between gap-1.5 ${
                          qty === 0
                            ? "bg-red-50/70 border-red-200"
                            : qty <= 2
                              ? "bg-amber-50/70 border-amber-200"
                              : "bg-blush-50 border-burgundy/10"
                        }`}
                      >
                        <span className="text-[10px] uppercase tracking-widest font-semibold text-burgundy/75 text-center">
                          {size}
                        </span>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              adjustProductSizeStock(product.id, size, -1);
                            }}
                            disabled={qty === 0}
                            aria-label={`Decrease ${product.name} size ${size} stock`}
                            className="w-7 h-7 rounded-full bg-blush-100 border border-burgundy/15 flex items-center justify-center text-burgundy hover:bg-burgundy hover:text-blush-100 disabled:opacity-40 transition"
                          >
                            <Minus className="w-3 h-3" />
                          </button>

                          <span
                            className={`min-w-[26px] text-center font-serif text-xl font-semibold ${
                              qty === 0 ? "text-red-700" : "text-burgundy"
                            }`}
                          >
                            {qty}
                          </span>

                          <button
                            type="button"
                            onClick={() => {
                              adjustProductSizeStock(product.id, size, 1);
                            }}
                            aria-label={`Increase ${product.name} size ${size} stock`}
                            className="w-7 h-7 rounded-full bg-blush-100 border border-burgundy/15 flex items-center justify-center text-burgundy hover:bg-burgundy hover:text-blush-100 transition"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-[9px] uppercase tracking-wider text-burgundy/60">
                          {qty === 0
                            ? "Out"
                            : qty <= 2
                              ? "Low"
                              : "Available"}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Add / Edit Stock & Sizes Buttons */}
                <div className="flex sm:flex-row lg:flex-col gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => openRestockModal(product, "add")}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-burgundy text-blush-100 text-[11px] uppercase tracking-[0.16em] font-medium hover:bg-burgundy-dark transition"
                  >
                    <PackagePlus className="w-3.5 h-3.5" />
                    <span>Add Stock</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openRestockModal(product, "set")}
                    className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-blush-50 border border-burgundy/20 text-[11px] uppercase tracking-[0.16em] font-medium text-burgundy hover:bg-blush-100 transition"
                  >
                    Sizes &amp; Exact
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Restock / Manage Item Sizes Modal */}
      {restockProduct && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div
            onClick={() => setRestockProduct(null)}
            className="absolute inset-0 bg-burgundy/40 backdrop-blur-sm"
          />
          <form
            onSubmit={handleApplyRestock}
            className="relative z-10 w-full sm:max-w-lg bg-blush-50 rounded-t-3xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl border border-burgundy/15 space-y-5 max-h-[90dvh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-[0.22em] text-blush-400 font-semibold">
                  {restockMode === "add"
                    ? "Restock Inventory"
                    : "Edit Item Sizes & Stock"}
                </span>
                <h2 className="font-serif text-2xl text-burgundy">
                  {restockProduct.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setRestockProduct(null)}
                className="p-2 rounded-full hover:bg-burgundy/10 text-burgundy"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mode Switch */}
            <div className="grid grid-cols-2 p-1 rounded-full bg-blush-100 border border-burgundy/10">
              <button
                type="button"
                onClick={() => {
                  setRestockMode("add");
                  setDraftStock(
                    buildDraftForMode(draftSizes, restockProduct, "add")
                  );
                }}
                className={`py-2 rounded-full text-xs uppercase tracking-wider font-medium transition ${
                  restockMode === "add"
                    ? "bg-burgundy text-blush-100"
                    : "text-burgundy/75"
                }`}
              >
                Add Stock (+)
              </button>
              <button
                type="button"
                onClick={() => {
                  setRestockMode("set");
                  setDraftStock(
                    buildDraftForMode(draftSizes, restockProduct, "set")
                  );
                }}
                className={`py-2 rounded-full text-xs uppercase tracking-wider font-medium transition ${
                  restockMode === "set"
                    ? "bg-burgundy text-blush-100"
                    : "text-burgundy/75"
                }`}
              >
                Set Exact Qty
              </button>
            </div>

            {/* Active Sizes Inputs */}
            <div className="grid grid-cols-2 gap-3">
              {draftSizes.map((size) => {
                const currentQty = getProductStockMap(restockProduct)[size] ?? 0;

                return (
                  <div
                    key={size}
                    className="p-3 rounded-2xl bg-blush-100/60 border border-burgundy/15 space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-[11px] gap-1">
                      <span className="font-semibold uppercase tracking-wider text-burgundy truncate">
                        {size}
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="text-burgundy/60">
                          Now: {currentQty}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemoveDraftSize(size)}
                          aria-label={`Remove size ${size}`}
                          className="p-0.5 rounded-full text-burgundy/55 hover:text-burgundy hover:bg-blush-50 transition"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <input
                      type="number"
                      min="0"
                      value={draftStock[size] ?? 0}
                      onChange={(e) =>
                        setDraftStock((prev) => ({
                          ...prev,
                          [size]: Math.max(0, Number(e.target.value) || 0),
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl bg-blush-50 border border-burgundy/20 text-sm font-semibold text-burgundy focus:outline-none focus:border-burgundy"
                    />
                  </div>
                );
              })}
            </div>

            {/* Add Another Size to This Item */}
            <div className="p-3.5 rounded-2xl bg-blush-100/40 border border-burgundy/10 space-y-2.5">
              <span className="text-[10px] uppercase tracking-widest font-semibold text-burgundy block">
                Add Another Size to This Item
              </span>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={newSizeLabel}
                  onChange={(e) => setNewSizeLabel(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddDraftSize(newSizeLabel);
                    }
                  }}
                  placeholder="e.g. XL, XXL, Free Size, UK 10"
                  className="flex-1 px-3 py-2 rounded-xl bg-blush-50 border border-burgundy/20 text-xs text-burgundy focus:outline-none focus:border-burgundy"
                />
                <button
                  type="button"
                  onClick={() => handleAddDraftSize(newSizeLabel)}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-burgundy text-blush-100 text-xs uppercase tracking-wider font-medium hover:bg-burgundy-dark transition shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {PRESET_SIZES.filter(
                  (preset) =>
                    !draftSizes.some(
                      (s) => s.toLowerCase() === preset.toLowerCase()
                    )
                ).map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => handleAddDraftSize(preset)}
                    className="px-2.5 py-1 rounded-full bg-blush-50 border border-burgundy/20 text-[10px] font-medium text-burgundy hover:bg-burgundy hover:text-blush-100 transition"
                  >
                    + {preset}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setRestockProduct(null)}
                className="px-5 py-2.5 rounded-full border border-burgundy/25 text-xs uppercase tracking-widest text-burgundy"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-burgundy text-blush-100 text-xs uppercase tracking-widest font-medium hover:bg-burgundy-dark transition"
              >
                {restockMode === "add" ? "Add to Stock" : "Save Sizes & Stock"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
