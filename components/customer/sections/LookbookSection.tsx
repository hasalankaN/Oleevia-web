"use client";

import React from "react";

import Link from "next/link";

import { SparkleIcon } from "@/components/shared/SparkleIcon";

interface LookbookSectionProps {
  isStandalonePage?: boolean;
}

export function LookbookSection({
  isStandalonePage = false,
}: LookbookSectionProps) {
  return (
    <section
      id="lookbook"
      className={`relative bg-blush-50 overflow-hidden ${
        isStandalonePage
          ? "pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
          : "py-16 sm:py-24 lg:py-32"
      }`}
    >
      <div className="pointer-events-none absolute -right-32 top-1/4 w-[300px] h-[300px] sm:w-[420px] sm:h-[420px] rounded-full bg-blush-100/90" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Overlapping Editorial Visuals */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-12 gap-3 sm:gap-4 items-center">
              <div className="col-span-7 overflow-hidden rounded-2xl sm:rounded-3xl shadow-xl aspect-[3/4] bg-blush-200 reveal-up">
                <img
                  src="https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=800&q=85"
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://placehold.co/600x800/EAD0C8/59121C?text=Oleeviya+Atelier";
                  }}
                  alt="Editorial portrait in soft neutral tailoring"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                />
              </div>
              <div className="col-span-5 space-y-3 sm:space-y-4">
                <div
                  className="overflow-hidden rounded-2xl sm:rounded-3xl shadow-lg aspect-[3/4] bg-blush-200 reveal-up"
                  style={{ transitionDelay: "160ms" }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=85"
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://placehold.co/500x650/F5DFD8/59121C?text=Craftsmanship";
                    }}
                    alt="Close-up fabric drape"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                  />
                </div>
                <div
                  className="p-3.5 sm:p-5 rounded-2xl bg-blush-100 border border-burgundy/10 reveal-up"
                  style={{ transitionDelay: "260ms" }}
                >
                  <SparkleIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-burgundy mb-1.5 sm:mb-2" />
                  <p className="font-serif italic text-sm sm:text-lg text-burgundy leading-snug">
                    &quot;Elegance is never loud; it lingers in the grace of
                    every stitch.&quot;
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Brand Story Narrative */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6 reveal-up">
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.28em] text-blush-400 font-medium">
              Editorial Lookbook
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-burgundy leading-[1.12]">
              Crafted for the Woman Who Cherishes{" "}
              <span className="italic">Quiet Luxury</span>
            </h2>
            <p className="text-sm sm:text-base text-burgundy/80 leading-relaxed font-light">
              Born from a love of romantic tailoring and modern poise,{" "}
              <strong className="font-medium text-burgundy">
                Oleeviya Clothing
              </strong>{" "}
              creates pieces that transition effortlessly from sunlit morning
              cafés to candlelit evening gatherings.
            </p>
            <p className="text-sm sm:text-base text-burgundy/80 leading-relaxed font-light">
              Every garment is thoughtfully patterned in limited runs using
              fluid mulberry silks, French seams, and signature bow-inspired
              detailing—ensuring a flattering drape that celebrates your
              individuality.
            </p>

            <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row gap-3">
              <Link
                href="/customer/new-arrivals"
                className="btn-liquid inline-block w-full sm:w-auto text-center px-8 py-3.5 rounded-full border border-burgundy text-xs uppercase tracking-[0.22em] font-medium text-burgundy"
              >
                Shop Signature Pieces
              </Link>
              {!isStandalonePage && (
                <Link
                  href="/customer/our-story"
                  className="inline-block w-full sm:w-auto text-center px-8 py-3.5 rounded-full bg-blush-100 text-xs uppercase tracking-[0.22em] font-medium text-burgundy hover:bg-blush-200 transition"
                >
                  Read Our Story
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
