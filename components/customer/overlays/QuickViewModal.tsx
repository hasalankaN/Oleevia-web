"use client";

import React, { useEffect, useState } from "react";

import Link from "next/link";

import {
  getFirstAvailableSize,
  getProductSizes,
  getProductStockMap,
  getStockStatus,
  getTotalStock,
} from "@/lib/stock";
import {
  formatProductPrice,
  useStorefrontStore,
} from "@/store/storefrontStore";
import type { ProductSize } from "@/types/product";

export function QuickViewModal() {
  const products = useStorefrontStore((s) => s.products);
  const quickViewProductId = useStorefrontStore((s) => s.quickViewProductId);
  const closeQuickView = useStorefrontStore((s) => s.closeQuickView);
  const addToCart = useStorefrontStore((s) => s.addToCart);
  const currency = useStorefrontStore((s) => s.currency);

  const [selectedSize, setSelectedSize] = useState<ProductSize>("S");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (quickViewProductId !== null) {
      const target = products.find((p) => p.id === quickViewProductId);
      const fallback = target ? getProductSizes(target)[0] : "S";

      setSelectedSize(
        (target && getFirstAvailableSize(target)) ?? fallback ?? "S"
      );
      const frame = requestAnimationFrame(() => setIsVisible(true));

      return () => cancelAnimationFrame(frame);
    }

    setIsVisible(false);

    return undefined;
  }, [quickViewProductId, products]);

  if (quickViewProductId === null) return null;

  const product = products.find((p) => p.id === quickViewProductId);

  if (!product) return null;

  const itemSizes = getProductSizes(product);
  const stockMap = getProductStockMap(product);
  const totalStock = getTotalStock(product);
  const stockStatus = getStockStatus(totalStock);
  const activeSize = itemSizes.includes(selectedSize)
    ? selectedSize
    : (itemSizes[0] ?? selectedSize);
  const selectedSizeStock = stockMap[activeSize] ?? 0;
  const isOutOfStock = totalStock <= 0 || selectedSizeStock <= 0;

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => closeQuickView(), 280);
  };

  const handleAddToBag = () => {
    addToCart(product.id, activeSize);
    handleClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-4">
      <div
        onClick={handleClose}
        className={`absolute inset-0 bg-burgundy/45 backdrop-blur-sm transition-opacity duration-300 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Bottom sheet on mobile, centered 2-col luxury modal on md+ */}
      <div
        className={`relative z-10 w-full md:max-w-3xl bg-blush-50 rounded-t-[32px] md:rounded-3xl shadow-2xl overflow-hidden border border-burgundy/15 max-h-[90dvh] md:max-h-none overflow-y-auto no-scrollbar grid grid-cols-1 md:grid-cols-2 transition-all duration-300 ease-luxury ${
          isVisible
            ? "translate-y-0 md:scale-100 opacity-100"
            : "translate-y-full md:translate-y-4 md:scale-95 opacity-0"
        }`}
      >
        <button
          onClick={handleClose}
          aria-label="Close Quick View"
          className="hidden md:flex absolute top-4 right-4 z-20 p-2 rounded-full bg-blush-50/90 text-burgundy hover:bg-burgundy hover:text-blush-100 transition"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Desktop Left Image */}
        <div className="hidden md:block bg-blush-200 overflow-hidden">
          <img
            src={product.image1}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content Column */}
        <div className="p-5 pb-8 sm:p-7 md:p-9 flex flex-col justify-between">
          <div>
            {/* Mobile Drag Handle */}
            <div className="w-10 h-1 bg-burgundy/20 rounded-full mx-auto mb-4 md:hidden" />

            {/* Mobile Compact Header + Image */}
            <div className="flex gap-4 md:block">
              <img
                src={product.image1}
                alt={product.name}
                className="md:hidden w-28 h-36 object-cover rounded-2xl bg-blush-200 shrink-0 shadow-sm"
              />
              <div className="flex-1">
                <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.25em] text-blush-400 font-semibold">
                  {product.category}
                </span>
                <h3 className="font-serif text-2xl md:text-3xl text-burgundy leading-tight mt-0.5 md:mt-1">
                  {product.name}
                </h3>
                <p className="font-serif text-xl md:text-2xl font-semibold md:font-normal text-burgundy md:text-burgundy/90 mt-1 md:mt-2">
                  {formatProductPrice(product, currency)}
                </p>
                <div className="mt-2">
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-semibold border ${
                      totalStock <= 0
                        ? "bg-red-50 text-red-800 border-red-200"
                        : stockStatus === "low_stock"
                          ? "bg-amber-50 text-amber-800 border-amber-200"
                          : "bg-emerald-50 text-emerald-800 border-emerald-200"
                    }`}
                  >
                    {totalStock <= 0
                      ? "Out of Stock"
                      : stockStatus === "low_stock"
                        ? `Low Stock • Only ${totalStock} left`
                        : `In Stock • ${totalStock} available`}
                  </span>
                </div>
                <p className="md:hidden text-[10px] text-burgundy/65 mt-2 bg-blush-100 inline-block px-2.5 py-1 rounded-full">
                  {product.fabric}
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-burgundy/75 leading-relaxed mt-4 font-light">
              {product.description}
            </p>
            <p className="hidden md:block text-[11px] uppercase tracking-wider text-burgundy/60 mt-4 pt-4 border-t border-burgundy/10">
              Composition: {product.fabric}
            </p>

            {/* Responsive Size Selector */}
            <div className="mt-5">
              <div className="flex items-center justify-between mb-2 md:mb-2.5">
                <span className="text-[11px] md:text-xs uppercase tracking-widest font-semibold md:font-normal text-burgundy md:text-burgundy/80">
                  Select Size
                </span>
                <span className="text-[10px] text-burgundy/70">
                  {selectedSizeStock <= 0
                    ? `Size ${activeSize}: Out of stock`
                    : `Size ${activeSize}: ${selectedSizeStock} left`}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {itemSizes.map((size) => {
                  const qty = stockMap[size] ?? 0;
                  const sizeOut = qty <= 0;

                  return (
                    <button
                      key={size}
                      disabled={sizeOut}
                      onClick={() => setSelectedSize(size)}
                      className={`px-3.5 py-2.5 md:py-0 md:min-w-[48px] md:h-11 rounded-xl md:rounded-full text-xs font-semibold md:font-medium border transition ${
                        sizeOut
                          ? "bg-burgundy/5 border-burgundy/10 text-burgundy/35 line-through cursor-not-allowed"
                          : activeSize === size
                            ? "bg-burgundy text-blush-100 border-burgundy"
                            : "bg-blush-100/60 md:bg-transparent border-burgundy/15 md:border-burgundy/25 text-burgundy hover:border-burgundy"
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-6 md:mt-8 space-y-2.5">
            <button
              onClick={handleAddToBag}
              disabled={isOutOfStock}
              className="btn-liquid-dark w-full py-3.5 rounded-full text-[11px] md:text-xs uppercase tracking-[0.22em] font-semibold md:font-medium shadow-lg shadow-burgundy/20 active:scale-[0.98] disabled:opacity-45 disabled:cursor-not-allowed transition"
            >
              {isOutOfStock ? "Out of Stock" : "Add to Shopping Bag"}
            </button>
            <Link
              href={`/customer/products/${product.id}`}
              onClick={handleClose}
              className="block text-center text-[11px] uppercase tracking-[0.2em] text-burgundy/75 hover:text-burgundy underline pt-1"
            >
              View Full Product Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
