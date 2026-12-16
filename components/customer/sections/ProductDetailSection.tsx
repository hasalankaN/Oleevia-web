"use client";

import React, { useState } from "react";

import Link from "next/link";

import { PRODUCT_SIZES } from "@/data/products";
import {
  formatProductPrice,
  useStorefrontStore,
} from "@/store/storefrontStore";
import type { ProductSize } from "@/types/product";
import { ProductCard } from "../products/ProductCard";

interface ProductDetailSectionProps {
  productId: number;
}

export function ProductDetailSection({ productId }: ProductDetailSectionProps) {
  const products = useStorefrontStore((s) => s.products);
  const product = products.find((p) => p.id === productId);

  const [selectedSize, setSelectedSize] = useState<ProductSize>("S");
  const [activeImageIndex, setActiveImageIndex] = useState<0 | 1>(0);

  const currency = useStorefrontStore((s) => s.currency);
  const wishlistIds = useStorefrontStore((s) => s.wishlistIds);
  const toggleWishlist = useStorefrontStore((s) => s.toggleWishlist);
  const addToCart = useStorefrontStore((s) => s.addToCart);
  const openCart = useStorefrontStore((s) => s.openCart);

  if (!product) {
    return (
      <section className="pt-32 pb-20 sm:pt-40 sm:pb-28 bg-blush-50">
        <div className="max-w-xl mx-auto px-4 text-center space-y-4">
          <h1 className="font-serif text-4xl text-burgundy">
            Piece Not Found
          </h1>
          <p className="text-sm text-burgundy/75">
            This silhouette may no longer be in our current capsule.
          </p>
          <Link
            href="/customer/new-arrivals"
            className="inline-block px-7 py-3 rounded-full bg-burgundy text-blush-100 text-xs uppercase tracking-[0.2em] font-medium"
          >
            Back to New Arrivals
          </Link>
        </div>
      </section>
    );
  }

  const isWishlisted = wishlistIds.includes(product.id);
  const activeImage = activeImageIndex === 0 ? product.image1 : product.image2;
  const relatedProducts = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  return (
    <section className="pt-28 pb-16 sm:pt-36 sm:pb-24 bg-blush-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-16 sm:space-y-24">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-burgundy/65">
          <Link href="/customer" className="hover:text-burgundy">
            Home
          </Link>
          <span>/</span>
          <Link href="/customer/new-arrivals" className="hover:text-burgundy">
            New Arrivals
          </Link>
          <span>/</span>
          <span className="text-burgundy truncate">{product.name}</span>
        </div>

        {/* Main Detail Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Gallery */}
          <div className="lg:col-span-6 space-y-3 sm:space-y-4">
            <div className="overflow-hidden rounded-3xl aspect-[3/4] bg-blush-200 shadow-lg">
              <img
                src={activeImage}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {[product.image1, product.image2].map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx as 0 | 1)}
                  className={`overflow-hidden rounded-2xl aspect-[4/3] border-2 transition ${
                    activeImageIndex === idx
                      ? "border-burgundy"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} view ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Info & Actions */}
          <div className="lg:col-span-6 space-y-6 lg:sticky lg:top-28">
            <div>
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-blush-400 font-semibold">
                {product.category}
              </span>
              <h1 className="font-serif text-3xl sm:text-5xl text-burgundy mt-1">
                {product.name}
              </h1>
              <p className="font-serif text-2xl sm:text-3xl text-burgundy/90 mt-2">
                {formatProductPrice(product, currency)}
              </p>
            </div>

            <p className="text-sm sm:text-base text-burgundy/80 leading-relaxed font-light">
              {product.description}
            </p>

            <div className="p-4 rounded-2xl bg-blush-100/70 border border-burgundy/10 text-xs text-burgundy/80">
              <strong className="font-medium text-burgundy">
                Fabric Composition:
              </strong>{" "}
              {product.fabric}
            </div>

            {/* Size Selector */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest font-medium text-burgundy">
                  Select Size
                </span>
                <span className="text-[11px] text-burgundy/60">
                  True to size fit
                </span>
              </div>
              <div className="grid grid-cols-4 sm:flex items-center gap-3">
                {PRODUCT_SIZES.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-2.5 sm:py-0 sm:w-12 sm:h-12 rounded-xl sm:rounded-full text-xs font-semibold border transition ${
                      selectedSize === size
                        ? "bg-burgundy text-blush-100 border-burgundy"
                        : "border-burgundy/25 text-burgundy hover:border-burgundy"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => {
                  addToCart(product.id, selectedSize);
                  openCart();
                }}
                className="btn-liquid-dark flex-1 py-4 rounded-full text-xs uppercase tracking-[0.22em] font-medium shadow-lg shadow-burgundy/15"
              >
                Add to Shopping Bag
              </button>
              <button
                onClick={() => toggleWishlist(product.id)}
                className="px-6 py-4 rounded-full border border-burgundy/30 text-xs uppercase tracking-[0.2em] font-medium text-burgundy hover:bg-blush-100 transition"
              >
                {isWishlisted ? "Saved in Wishlist" : "Save to Wishlist"}
              </button>
            </div>
          </div>
        </div>

        {/* Related Pieces */}
        {relatedProducts.length > 0 && (
          <div className="pt-10 border-t border-burgundy/10 space-y-8">
            <div className="flex items-end justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] text-blush-400 font-semibold">
                  Pair With
                </span>
                <h2 className="font-serif text-3xl text-burgundy mt-1">
                  More in {product.category}
                </h2>
              </div>
              <Link
                href="/customer/new-arrivals"
                className="text-xs uppercase tracking-widest text-burgundy/75 underline"
              >
                View All
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-7">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
