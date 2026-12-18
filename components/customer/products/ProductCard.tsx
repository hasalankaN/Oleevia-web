"use client";

import React, { useState } from "react";

import Link from "next/link";

import {
  getProductSizes,
  getProductStockMap,
  getStockStatus,
  getTotalStock,
} from "@/lib/stock";
import {
  formatProductPrice,
  useStorefrontStore,
} from "@/store/storefrontStore";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [isPopping, setIsPopping] = useState(false);

  const currency = useStorefrontStore((s) => s.currency);
  const wishlistIds = useStorefrontStore((s) => s.wishlistIds);
  const toggleWishlist = useStorefrontStore((s) => s.toggleWishlist);
  const addToCart = useStorefrontStore((s) => s.addToCart);
  const openQuickView = useStorefrontStore((s) => s.openQuickView);

  const isWishlisted = wishlistIds.includes(product.id);
  const itemSizes = getProductSizes(product);
  const stockMap = getProductStockMap(product);
  const totalStock = getTotalStock(product);
  const stockStatus = getStockStatus(totalStock);
  const isOutOfStock = stockStatus === "out_of_stock";

  const handleToggleWishlist = () => {
    toggleWishlist(product.id);
    setIsPopping(true);
    setTimeout(() => setIsPopping(false), 450);
  };

  return (
    <article className="group flex flex-col">
      <div className="relative overflow-hidden rounded-2xl aspect-[3/4] bg-blush-200/60 shadow-sm">
        <Link
          href={`/customer/products/${product.id}`}
          className="block w-full h-full"
          aria-label={`View ${product.name}`}
        >
          <img
            src={product.image1}
            onError={(e) => {
              e.currentTarget.src = `https://placehold.co/600x800/EAD0C8/59121C?text=${encodeURIComponent(
                product.name
              )}`;
            }}
            alt={product.name}
            className={`cursor-pointer w-full h-full object-cover transition-all duration-700 ease-luxury lg:group-hover:scale-105 lg:group-hover:opacity-0 ${
              isOutOfStock ? "opacity-65 grayscale-[25%]" : ""
            }`}
          />

          <img
            src={product.image2}
            onError={(e) => {
              e.currentTarget.src = `https://placehold.co/600x800/F5DFD8/59121C?text=${encodeURIComponent(
                product.name
              )}`;
            }}
            alt={`${product.name} alternate view`}
            className={`hidden lg:block cursor-pointer absolute inset-0 w-full h-full object-cover opacity-0 scale-105 transition-all duration-700 ease-luxury group-hover:opacity-100 group-hover:scale-100 ${
              isOutOfStock ? "grayscale-[25%]" : ""
            }`}
          />
        </Link>

        {/* Stock Level Badge */}
        <span
          className={`absolute top-2.5 left-2.5 sm:top-3.5 sm:left-3.5 z-10 px-2.5 py-1 rounded-full text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider shadow-sm backdrop-blur-md ${
            isOutOfStock
              ? "bg-burgundy text-blush-100"
              : stockStatus === "low_stock"
                ? "bg-amber-100/95 text-amber-900 border border-amber-300/70"
                : "bg-blush-50/90 text-burgundy border border-burgundy/10"
          }`}
        >
          {isOutOfStock
            ? "Out of Stock"
            : stockStatus === "low_stock"
              ? `Low Stock • ${totalStock} left`
              : `${totalStock} in stock`}
        </span>

        {/* Wishlist Heart Button */}
        <button
          onClick={handleToggleWishlist}
          aria-label="Add to Wishlist"
          className={`absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 z-10 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-blush-50/85 backdrop-blur-md flex items-center justify-center text-burgundy hover:bg-blush-50 active:scale-90 transition shadow-sm ${
            isPopping ? "heart-pop" : ""
          }`}
        >
          <svg
            className={`w-4 h-4 ${
              isWishlisted ? "fill-burgundy text-burgundy" : "fill-none"
            }`}
            stroke="currentColor"
            strokeWidth="1.8"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 20.5s-7.5-4.8-9.3-9.2C1.2 7.7 3.8 4.5 7.3 4.5c2 0 3.7 1 4.7 2.5 1-1.5 2.7-2.5 4.7-2.5 3.5 0 6.1 3.2 4.6 6.8-1.8 4.4-9.3 9.2-9.3 9.2z"
            />
          </svg>
        </button>

        {/* Mobile/Tablet Touch Quick-Add Pill */}
        {isOutOfStock ? (
          <span className="lg:hidden absolute bottom-2.5 right-2.5 z-10 px-3 py-1.5 rounded-full bg-burgundy/90 text-[10px] font-semibold uppercase tracking-wider text-blush-100 shadow-sm">
            Out of Stock
          </span>
        ) : (
          <button
            onClick={() => openQuickView(product.id)}
            className="lg:hidden absolute bottom-2.5 right-2.5 z-10 px-3 py-1.5 rounded-full bg-blush-50/90 backdrop-blur-md text-[10px] font-semibold uppercase tracking-wider text-burgundy border border-burgundy/10 shadow-sm active:bg-burgundy active:text-blush-100 transition"
          >
            + Quick Add
          </button>
        )}

        {/* Desktop Slide-Up Frosted Glass Quick-Add Size Bar */}
        <div className="hidden lg:block absolute inset-x-3 bottom-3 z-10 p-2.5 rounded-xl bg-blush-50/90 backdrop-blur-md border border-burgundy/10 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-luxury">
          {isOutOfStock ? (
            <p className="text-[10px] uppercase tracking-[0.22em] text-center font-semibold text-burgundy py-1">
              Currently Out of Stock
            </p>
          ) : (
            <>
              <p className="text-[9px] uppercase tracking-[0.22em] text-center text-burgundy/70 mb-1.5">
                Quick Add Size
              </p>
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {itemSizes.map((size) => {
                  const sizeQty = stockMap[size] ?? 0;
                  const sizeOut = sizeQty <= 0;

                  return (
                    <button
                      key={size}
                      disabled={sizeOut}
                      onClick={() => addToCart(product.id, size)}
                      title={
                        sizeOut ? `Size ${size}: Out of stock` : `${sizeQty} left`
                      }
                      className={`min-w-[42px] px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition ${
                        sizeOut
                          ? "text-burgundy/35 line-through cursor-not-allowed bg-burgundy/5"
                          : "text-burgundy hover:bg-burgundy hover:text-blush-100"
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Product Details */}
      <div className="pt-2.5 sm:pt-4 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-0.5 sm:gap-2 px-0.5 sm:px-0">
        <div className="min-w-0">
          <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-blush-400 font-medium block">
            {product.category}
          </span>
          <Link
            href={`/customer/products/${product.id}`}
            className="block font-serif text-lg sm:text-xl text-burgundy hover:italic transition mt-0.5 truncate sm:whitespace-normal"
          >
            {product.name}
          </Link>
        </div>
        <span className="font-serif text-sm sm:text-lg font-semibold sm:font-medium text-burgundy/90 sm:text-burgundy shrink-0">
          {formatProductPrice(product, currency)}
        </span>
      </div>
    </article>
  );
}
