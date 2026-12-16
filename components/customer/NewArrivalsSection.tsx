"use client";

import React from "react";

import { PRODUCTS } from "@/data/products";
import { useStorefrontStore } from "@/store/storefrontStore";
import type { CategoryFilter } from "@/types/product";
import { ProductCard } from "./ProductCard";

const FILTER_CATEGORIES: CategoryFilter[] = [
  "All",
  "Dresses",
  "Silk Sets",
  "Evening",
];

export function NewArrivalsSection() {
  const activeCategory = useStorefrontStore((s) => s.activeCategory);
  const searchQuery = useStorefrontStore((s) => s.searchQuery);
  const currency = useStorefrontStore((s) => s.currency);
  const setActiveCategory = useStorefrontStore((s) => s.setActiveCategory);
  const toggleCurrency = useStorefrontStore((s) => s.toggleCurrency);
  const resetFilters = useStorefrontStore((s) => s.resetFilters);

  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesCategory =
      activeCategory === "All" || p.category === activeCategory;

    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <section
      id="new-arrivals"
      className="py-16 sm:py-20 lg:py-28 bg-blush-100/45 border-t border-burgundy/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header & Interactive Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-5 sm:gap-6 reveal-up">
          <div className="flex items-end justify-between">
            <div>
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.28em] text-blush-400 font-medium">
                The Latest Edit
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-burgundy mt-1 sm:mt-2">
                New Arrivals
              </h2>
            </div>

            <button
              onClick={toggleCurrency}
              className="sm:hidden px-3 py-1.5 rounded-full bg-blush-100 border border-burgundy/15 text-[10px] font-semibold uppercase tracking-wider text-burgundy"
            >
              {currency === "USD" ? "USD $" : "LKR Rs"}
            </button>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0 sm:flex-wrap">
            {FILTER_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`shrink-0 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-[11px] sm:text-xs uppercase tracking-[0.18em] font-medium transition ${
                    isActive
                      ? "bg-burgundy text-blush-100"
                      : "bg-blush-50 text-burgundy border border-burgundy/15 hover:border-burgundy"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Product Grid (2 cols on mobile, 3 on tablet, 4 on desktop) */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-3.5 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:gap-x-7 lg:gap-y-12">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-14 sm:py-16">
            <p className="font-serif italic text-2xl text-burgundy">
              No garments matched your search.
            </p>
            <button
              onClick={resetFilters}
              className="mt-4 px-6 py-2.5 rounded-full border border-burgundy text-xs uppercase tracking-widest text-burgundy hover:bg-burgundy hover:text-blush-100 transition"
            >
              View All Pieces
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
