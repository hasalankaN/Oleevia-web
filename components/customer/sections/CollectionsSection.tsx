"use client";

import React from "react";

import Link from "next/link";

import { SparkleIcon } from "@/components/shared/SparkleIcon";
import { useStorefrontStore } from "@/store/storefrontStore";

interface CollectionsSectionProps {
  isStandalonePage?: boolean;
}

export function CollectionsSection({
  isStandalonePage = false,
}: CollectionsSectionProps) {
  const categories = useStorefrontStore((s) => s.categories);
  const setActiveCategory = useStorefrontStore((s) => s.setActiveCategory);

  const displayedCategories = isStandalonePage
    ? categories
    : categories.filter((c) => c.featured);

  return (
    <section
      id="collections"
      className={`bg-blush-50 ${
        isStandalonePage
          ? "pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
          : "py-16 sm:py-20 lg:py-28"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 reveal-up">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.28em] text-blush-400 font-medium">
            Curated Edits
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-burgundy mt-2">
            Dressed for Every Chapter
          </h2>
          <div className="flex items-center justify-center space-x-3 mt-3 sm:mt-4">
            <span className="w-12 h-[1px] bg-burgundy/25" />
            <SparkleIcon className="w-3.5 h-3.5 text-blush-400" />
            <span className="w-12 h-[1px] bg-burgundy/25" />
          </div>
          {isStandalonePage && (
            <p className="text-xs sm:text-sm text-burgundy/75 mt-4 font-light leading-relaxed">
              Explore each seasonal chapter crafted in small batches from natural
              silks, cotton poplins, and Belgian flax linens.
            </p>
          )}
        </div>

        {/* Horizontal snap carousel on mobile, 3-column grid on md+ */}
        <div className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0 md:overflow-visible md:grid md:grid-cols-3 md:gap-8">
          {displayedCategories.map((col, idx) => (
            <Link
              key={col.id}
              href={`/customer/new-arrivals?category=${encodeURIComponent(
                col.name
              )}`}
              onClick={() => setActiveCategory(col.name)}
              className="snap-start shrink-0 w-[72vw] sm:w-64 md:w-auto group relative overflow-hidden rounded-2xl sm:rounded-3xl aspect-[3/4] bg-blush-200 block reveal-up"
              style={{ transitionDelay: `${(idx % 3) * 140}ms` }}
            >
              <img
                src={col.image}
                onError={(e) => {
                  e.currentTarget.src = `https://placehold.co/600x800/EAD0C8/59121C?text=${encodeURIComponent(
                    col.name
                  )}`;
                }}
                alt={col.name}
                className="w-full h-full object-cover transition-transform duration-1000 ease-luxury group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-burgundy/85 via-burgundy/15 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-8 text-blush-50">
                <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.26em] text-blush-200">
                  {col.tag}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl mt-1">
                  {col.name}
                </h3>
                {isStandalonePage && (
                  <p className="text-xs text-blush-100/80 mt-1.5 font-light line-clamp-2">
                    {col.subtitle}
                  </p>
                )}
                <p className="text-xs text-blush-100/85 mt-1.5 sm:mt-2 flex items-center gap-2 group-hover:translate-x-1.5 transition-transform duration-300">
                  <span>Discover Pieces</span>
                  <span>&rarr;</span>
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
