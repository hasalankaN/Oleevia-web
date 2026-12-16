"use client";

import React from "react";

import { SparkleIcon } from "@/components/shared/SparkleIcon";
import { useStorefrontStore } from "@/store/storefrontStore";
import type { CategoryFilter } from "@/types/product";

interface CollectionItem {
  index: string;
  tag: string;
  title: string;
  category: CategoryFilter;
  image: string;
  fallback: string;
  delay: string;
}

const COLLECTIONS: CollectionItem[] = [
  {
    index: "01 / Soirée",
    tag: "Evening Elegance Collection",
    title: "Evening Elegance",
    category: "Evening",
    image:
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=85",
    fallback:
      "https://placehold.co/600x800/EAD0C8/59121C?text=Evening+Elegance",
    delay: "0ms",
  },
  {
    index: "02 / Signature",
    tag: "Everyday Luxe Collection",
    title: "Everyday Luxe",
    category: "Dresses",
    image:
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=800&q=85",
    fallback: "https://placehold.co/600x800/F5DFD8/59121C?text=Everyday+Luxe",
    delay: "140ms",
  },
  {
    index: "03 / Resort",
    tag: "Silk and Linen Sets",
    title: "Silk & Linen Sets",
    category: "Silk Sets",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=85",
    fallback:
      "https://placehold.co/600x800/EAD0C8/59121C?text=Silk+and+Linen",
    delay: "280ms",
  },
];

export function CollectionsSection() {
  const setActiveCategory = useStorefrontStore((s) => s.setActiveCategory);

  return (
    <section id="collections" className="py-16 sm:py-20 lg:py-28 bg-blush-50">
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
        </div>

        {/* Horizontal snap carousel on mobile, 3-column grid on md+ */}
        <div className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0 md:overflow-visible md:grid md:grid-cols-3 md:gap-8">
          {COLLECTIONS.map((col) => (
            <a
              key={col.title}
              href="#new-arrivals"
              onClick={() => setActiveCategory(col.category)}
              className="snap-start shrink-0 w-[72vw] sm:w-64 md:w-auto group relative overflow-hidden rounded-2xl sm:rounded-3xl aspect-[3/4] bg-blush-200 block reveal-up"
              style={{ transitionDelay: col.delay }}
            >
              <img
                src={col.image}
                onError={(e) => {
                  e.currentTarget.src = col.fallback;
                }}
                alt={col.tag}
                className="w-full h-full object-cover transition-transform duration-1000 ease-luxury group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-burgundy/85 via-burgundy/15 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-8 text-blush-50">
                <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.26em] text-blush-200">
                  {col.index}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl mt-1">
                  {col.title}
                </h3>
                <p className="text-xs text-blush-100/85 mt-1.5 sm:mt-2 flex items-center gap-2 group-hover:translate-x-1.5 transition-transform duration-300">
                  <span>Discover Pieces</span>
                  <span>&rarr;</span>
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
