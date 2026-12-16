"use client";

import React from "react";

import Link from "next/link";

import { SparkleIcon } from "@/components/shared/SparkleIcon";

const ATELIER_PILLARS = [
  {
    index: "01",
    title: "Natural Mulberry Silks & Belgian Linen",
    description:
      "We source breathable, luminous natural weaves chosen for how softly they drape and endure across seasons.",
  },
  {
    index: "02",
    title: "Small-Batch French Seam Tailoring",
    description:
      "Each capsule is produced in limited runs with clean interior finishes and signature hand-tied ribbon closures.",
  },
  {
    index: "03",
    title: "Everyday Poise, Colombo to Worldwide",
    description:
      "Designed to move effortlessly from daytime cafés to candlelit soirées, delivered globally with bespoke packaging.",
  },
];

export function OurStorySection() {
  return (
    <section
      id="our-story"
      className="pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 bg-blush-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-16 sm:space-y-20">
        {/* Hero Narrative */}
        <div className="max-w-3xl mx-auto text-center space-y-5 reveal-up">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.28em] text-blush-400 font-medium">
            The Oleeviya Philosophy
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-burgundy leading-[1.1]">
            Find your <span className="italic">everyday</span> elegance.
          </h1>
          <p className="text-sm sm:text-base text-burgundy/80 leading-relaxed font-light">
            Oleeviya Clothing was founded on a quiet conviction: getting dressed
            each morning should feel romantic, unhurried, and deeply personal.
          </p>
        </div>

        {/* Atelier Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {ATELIER_PILLARS.map((pillar) => (
            <div
              key={pillar.index}
              className="p-7 sm:p-8 rounded-3xl bg-blush-100/75 border border-burgundy/10 space-y-3 reveal-up"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.25em] text-blush-400 font-semibold">
                  {pillar.index}
                </span>
                <SparkleIcon className="w-4 h-4 text-burgundy/60" />
              </div>
              <h2 className="font-serif text-2xl text-burgundy">
                {pillar.title}
              </h2>
              <p className="text-xs sm:text-sm text-burgundy/75 leading-relaxed font-light">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="rounded-3xl bg-blush-100 border border-burgundy/10 p-8 sm:p-12 text-center space-y-5 reveal-up">
          <p className="font-serif italic text-2xl sm:text-3xl text-burgundy max-w-xl mx-auto leading-snug">
            &quot;Elegance is never loud; it lingers in the grace of every
            stitch.&quot;
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              href="/customer/new-arrivals"
              className="btn-liquid-dark w-full sm:w-auto px-8 py-3.5 rounded-full text-xs uppercase tracking-[0.22em] font-medium"
            >
              Explore New Arrivals
            </Link>
            <Link
              href="/customer/collections"
              className="btn-liquid w-full sm:w-auto px-8 py-3.5 rounded-full border border-burgundy/35 text-xs uppercase tracking-[0.22em] font-medium text-burgundy"
            >
              Browse Collections
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
