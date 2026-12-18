"use client";

import React from "react";

import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  formatProductPrice,
  useStorefrontStore,
} from "@/store/storefrontStore";

export function WishlistDrawer() {
  const router = useRouter();

  const products = useStorefrontStore((s) => s.products);
  const isWishlistOpen = useStorefrontStore((s) => s.isWishlistOpen);
  const closeWishlist = useStorefrontStore((s) => s.closeWishlist);
  const wishlistIds = useStorefrontStore((s) => s.wishlistIds);
  const toggleWishlist = useStorefrontStore((s) => s.toggleWishlist);
  const openQuickView = useStorefrontStore((s) => s.openQuickView);
  const currency = useStorefrontStore((s) => s.currency);

  if (!isWishlistOpen) return null;

  const savedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="fixed inset-0 z-50">
      <div
        onClick={closeWishlist}
        className="absolute inset-0 bg-burgundy/40 backdrop-blur-sm transition-opacity"
      />
      <div className="absolute inset-y-0 right-0 w-full sm:max-w-md bg-blush-50 shadow-2xl flex flex-col justify-between">
        {/* Header */}
        <div className="p-5 sm:p-6 bg-blush-100/70 border-b border-burgundy/10 flex items-center justify-between">
          <div>
            <span className="text-[9px] uppercase tracking-[0.25em] text-blush-400 font-semibold">
              Your Curated Edit
            </span>
            <h3 className="font-serif text-2xl text-burgundy">Saved Pieces</h3>
          </div>
          <button
            onClick={closeWishlist}
            aria-label="Close Wishlist"
            className="p-2 rounded-full hover:bg-burgundy/10 text-burgundy transition"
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
        </div>

        {/* Saved Items */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
          {savedProducts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-3">
              <div className="w-14 h-14 rounded-full bg-blush-100 flex items-center justify-center text-burgundy">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 20.5s-7.5-4.8-9.3-9.2C1.2 7.7 3.8 4.5 7.3 4.5c2 0 3.7 1 4.7 2.5 1-1.5 2.7-2.5 4.7-2.5 3.5 0 6.1 3.2 4.6 6.8-1.8 4.4-9.3 9.2-9.3 9.2z"
                  />
                </svg>
              </div>
              <p className="font-serif italic text-2xl text-burgundy">
                No saved garments yet
              </p>
              <p className="text-xs text-burgundy/70 max-w-[240px]">
                Tap the heart icon on any silhouette to curate your personal
                Oleeviya wishlist.
              </p>
              <button
                onClick={() => {
                  closeWishlist();
                  router.push("/customer/new-arrivals");
                }}
                className="mt-2 px-6 py-2.5 rounded-full bg-burgundy text-blush-100 text-[11px] uppercase tracking-widest font-medium"
              >
                Explore Boutique
              </button>
            </div>
          ) : (
            savedProducts.map((product) => (
              <div
                key={product.id}
                className="flex gap-3.5 pb-4 border-b border-burgundy/10"
              >
                <Link
                  href={`/customer/products/${product.id}`}
                  onClick={closeWishlist}
                  className="shrink-0"
                >
                  <img
                    src={product.image1}
                    alt={product.name}
                    className="w-20 h-24 object-cover rounded-xl bg-blush-200 cursor-pointer"
                  />
                </Link>
                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <span className="text-[9px] uppercase tracking-[0.2em] text-blush-400 font-medium">
                      {product.category}
                    </span>
                    <Link
                      href={`/customer/products/${product.id}`}
                      onClick={closeWishlist}
                      className="block font-serif text-lg text-burgundy leading-tight truncate hover:italic"
                    >
                      {product.name}
                    </Link>
                    <p className="font-serif text-sm font-semibold text-burgundy/90 mt-0.5">
                      {formatProductPrice(product, currency)}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <button
                      onClick={() => {
                        closeWishlist();
                        openQuickView(product.id);
                      }}
                      className="px-3.5 py-1.5 rounded-full bg-burgundy text-blush-100 text-[10px] uppercase tracking-wider font-medium"
                    >
                      Select Size
                    </button>
                    <button
                      onClick={() => toggleWishlist(product.id)}
                      className="text-[11px] underline text-burgundy/60 hover:text-burgundy"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-4 sm:p-5 bg-blush-100/60 border-t border-burgundy/10">
          <Link
            href="/customer/wishlist"
            onClick={closeWishlist}
            className="block w-full py-3 rounded-full border border-burgundy text-center text-[11px] uppercase tracking-[0.2em] font-medium text-burgundy hover:bg-burgundy hover:text-blush-100 transition"
          >
            View Saved Wishlist Page
          </Link>
        </div>
      </div>
    </div>
  );
}
