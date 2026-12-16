"use client";

import React from "react";

import Link from "next/link";

import { useStorefrontStore } from "@/store/storefrontStore";
import { ProductCard } from "../products/ProductCard";

export function WishlistSection() {
  const products = useStorefrontStore((s) => s.products);
  const wishlistIds = useStorefrontStore((s) => s.wishlistIds);

  const savedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <section className="pt-28 pb-16 sm:pt-36 sm:pb-24 bg-blush-50 min-h-[70vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-burgundy/10 pb-6">
          <div>
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.28em] text-blush-400 font-medium">
              Your Curated Edit
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl text-burgundy mt-1">
              Saved Wishlist
            </h1>
          </div>
          <p className="text-xs uppercase tracking-widest text-burgundy/70">
            {savedProducts.length}{" "}
            {savedProducts.length === 1 ? "piece" : "pieces"} saved
          </p>
        </div>

        {savedProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-3.5 gap-y-8 sm:gap-x-6 sm:gap-y-10">
            {savedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center space-y-4">
            <p className="font-serif italic text-3xl text-burgundy">
              No saved garments yet
            </p>
            <p className="text-xs sm:text-sm text-burgundy/70 max-w-sm mx-auto">
              Tap the heart icon on any silhouette to curate your personal
              Oleeviya wishlist.
            </p>
            <Link
              href="/customer/new-arrivals"
              className="inline-block mt-2 px-7 py-3.5 rounded-full bg-burgundy text-blush-100 text-xs uppercase tracking-[0.2em] font-medium"
            >
              Explore Boutique
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
