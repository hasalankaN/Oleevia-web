"use client";

import React, { useEffect, useState } from "react";

import Link from "next/link";

import { SparkleIcon } from "@/components/shared/SparkleIcon";
import { useSettings } from "@/hooks/useStorefront";
import {
  formatProductPrice,
  useStorefrontStore,
} from "@/store/storefrontStore";

const HERO_SLIDES = [
  {
    src: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1000&q=85",
    alt: "Woman in elegant blush silk evening dress",
    fallback:
      "https://placehold.co/800x1000/EAD0C8/59121C?text=Oleeviya+Editorial+1",
  },
  {
    src: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=85",
    alt: "Draped satin evening gown editorial",
    fallback:
      "https://placehold.co/800x1000/EAD0C8/59121C?text=Oleeviya+Editorial+2",
  },
  {
    src: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1000&q=85",
    alt: "Romantic everyday luxury silhouette",
    fallback:
      "https://placehold.co/800x1000/EAD0C8/59121C?text=Oleeviya+Editorial+3",
  },
];

const SLIDE_INTERVAL_MS = 4500;

export function HeroSection() {
  const openQuickView = useStorefrontStore((s) => s.openQuickView);
  const currency = useStorefrontStore((s) => s.currency);
  const products = useStorefrontStore((s) => s.products);
  const featuredPiece = products[0];

  const { data: settings } = useSettings();
  const slides =
    settings?.heroSlides && settings.heroSlides.length > 0
      ? settings.heroSlides.map((s) => ({
          src: s.image,
          alt: s.alt,
          fallback:
            "https://placehold.co/800x1000/EAD0C8/59121C?text=Oleeviya+Editorial",
        }))
      : HERO_SLIDES;

  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    setActiveSlide(0);
  }, [slides.length]);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, SLIDE_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="relative pt-6 pb-16 sm:pt-10 sm:pb-20 lg:pt-12 lg:pb-24 bg-blush-100 overflow-hidden flex items-center">
      {/* Decorative Soft Blush Background Circles */}
      <div className="pointer-events-none absolute -bottom-28 -left-24 w-[280px] h-[280px] sm:w-[460px] sm:h-[460px] rounded-full bg-blush-200/80" />
      <div className="pointer-events-none absolute -top-20 -right-20 w-[240px] h-[240px] sm:w-[420px] sm:h-[420px] rounded-full bg-blush-200/75" />
      <div className="pointer-events-none absolute bottom-10 right-12 w-36 h-36 rounded-full bg-blush-200/60 hidden md:block" />

      {/* Floating Decorative 4-Point Sparkles */}
      <SparkleIcon className="pointer-events-none absolute top-14 left-[10%] w-5 h-5 sm:w-6 sm:h-6 text-blush-400 animate-twinkle" />
      <SparkleIcon className="pointer-events-none absolute bottom-20 left-[44%] w-4 h-4 sm:w-5 sm:h-5 text-blush-400/80 animate-twinkle-delayed" />
      <SparkleIcon className="pointer-events-none absolute top-24 right-[46%] w-4 h-4 text-burgundy/40 animate-twinkle hidden sm:block" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Typography Column */}
          <div className="lg:col-span-6 text-center lg:text-left space-y-5 sm:space-y-6 order-2 lg:order-1">
            <div className="inline-flex items-center space-x-2.5 px-4 py-1.5 rounded-full bg-blush-50/80 border border-burgundy/15 reveal-up">
              <span className="w-1.5 h-1.5 rounded-full bg-burgundy" />
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] font-medium text-burgundy">
                Autumn / Winter Capsule &apos;26
              </span>
            </div>

            <h1
              className="font-serif text-4xl sm:text-6xl xl:text-7xl font-normal text-burgundy leading-[1.08] tracking-tight reveal-up"
              style={{ transitionDelay: "120ms" }}
            >
              Find your <br />
              <span className="italic font-normal text-burgundy-light">
                everyday
              </span>{" "}
              elegance.
            </h1>

            <p
              className="max-w-lg mx-auto lg:mx-0 text-sm sm:text-base text-burgundy/80 leading-relaxed font-light reveal-up"
              style={{ transitionDelay: "220ms" }}
            >
              Thoughtfully tailored silhouettes crafted from lustrous silks,
              breathable European linens, and soft-touch crepes—designed to make
              every moment feel effortlessly poised.
            </p>

            <div
              className="pt-2 sm:pt-3 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 reveal-up"
              style={{ transitionDelay: "320ms" }}
            >
              <Link
                href="/customer/new-arrivals"
                className="btn-liquid-dark w-full sm:w-auto px-9 py-4 rounded-full text-xs uppercase tracking-[0.22em] font-medium shadow-lg shadow-burgundy/15 text-center"
              >
                Explore Collection
              </Link>
              <Link
                href="/customer/lookbook"
                className="btn-liquid w-full sm:w-auto px-8 py-4 rounded-full border border-burgundy/35 text-xs uppercase tracking-[0.22em] font-medium text-burgundy text-center"
              >
                View Lookbook
              </Link>
            </div>

            {/* Subtle Editorial Trust Highlights */}
            <div
              className="pt-5 sm:pt-6 grid grid-cols-3 gap-3 sm:gap-4 max-w-md mx-auto lg:mx-0 border-t border-burgundy/10 text-left reveal-up"
              style={{ transitionDelay: "420ms" }}
            >
              <div>
                <p className="font-serif text-xl sm:text-2xl text-burgundy">
                  100%
                </p>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-burgundy/65">
                  Natural Fabrics
                </p>
              </div>
              <div>
                <p className="font-serif text-xl sm:text-2xl text-burgundy">
                  Artisanal
                </p>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-burgundy/65">
                  Small-Batch Tailoring
                </p>
              </div>
              <div>
                <p className="font-serif text-xl sm:text-2xl text-burgundy">
                  Global
                </p>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-burgundy/65">
                  Express Delivery
                </p>
              </div>
            </div>
          </div>

          {/* Right Asymmetric Editorial Imagery (3-Image Smooth Video-Like Reel) */}
          <div className="lg:col-span-6 relative order-1 lg:order-2">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="img-curtain reveal-up overflow-hidden rounded-[28px] sm:rounded-3xl shadow-2xl shadow-burgundy/15 aspect-[4/5] bg-blush-200 relative">
                {slides.map((slide, idx) => {
                  const isActive = idx === activeSlide;

                  return (
                    <img
                      key={slide.src}
                      src={slide.src}
                      onError={(e) => {
                        e.currentTarget.src = slide.fallback;
                      }}
                      alt={slide.alt}
                      className={`absolute inset-0 w-full h-full object-cover object-center transition-all ease-out ${
                        isActive
                          ? "opacity-100 scale-105 duration-[4500ms]"
                          : "opacity-0 scale-100 duration-[1400ms]"
                      }`}
                      style={{
                        transitionProperty: "opacity, transform",
                        transitionDuration: isActive
                          ? "1400ms, 5200ms"
                          : "1400ms, 1400ms",
                      }}
                    />
                  );
                })}

                {/* Subtle Cinematic Progress Indicators */}
                <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-blush-50/45 backdrop-blur-md">
                  {slides.map((slide, idx) => (
                    <button
                      key={slide.src}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`Show editorial image ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all duration-500 ${
                        idx === activeSlide
                          ? "w-6 bg-burgundy"
                          : "w-1.5 bg-burgundy/40 hover:bg-burgundy/70"
                      }`}
                    />
                  ))}
                </div>

                {/* Mobile Quick-View Pill on Hero Card */}
                {featuredPiece && (
                  <button
                    onClick={() => openQuickView(featuredPiece.id)}
                    className="sm:hidden relative z-10 mt-auto mx-4 mb-4 w-[calc(100%-2rem)] top-[calc(100%-5.25rem)] px-4 py-3 rounded-2xl bg-blush-50/90 backdrop-blur-md border border-burgundy/10 flex items-center justify-between text-left shadow-lg active:scale-[0.98] transition"
                  >
                    <div>
                      <p className="font-serif italic text-base text-burgundy leading-tight">
                        {featuredPiece.name}
                      </p>
                      <p className="text-[10px] tracking-wider uppercase text-burgundy/70 mt-0.5">
                        Featured Piece &bull;{" "}
                        {formatProductPrice(featuredPiece, currency)}
                      </p>
                    </div>
                    <span className="w-8 h-8 rounded-full bg-burgundy text-blush-100 flex items-center justify-center shrink-0">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </span>
                  </button>
                )}
              </div>

              {/* Desktop/Tablet Floating Secondary Accent Card */}
              {featuredPiece && (
                <button
                  onClick={() => openQuickView(featuredPiece.id)}
                  className="hidden sm:block z-10 text-left absolute -bottom-8 -left-6 lg:-left-10 w-48 p-3 rounded-2xl bg-blush-50/95 backdrop-blur-md shadow-xl border border-burgundy/10 animate-float hover:scale-[1.03] transition"
                >
                  <div className="overflow-hidden rounded-xl aspect-[3/4] mb-2.5 bg-blush-200">
                    <img
                      src={featuredPiece.image2}
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://placehold.co/400x500/F5DFD8/59121C?text=Silk+Details";
                      }}
                      alt="Oleeviya Signature Drape"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="font-serif italic text-base text-burgundy leading-tight">
                    {featuredPiece.name}
                  </p>
                  <p className="text-[11px] tracking-wider uppercase text-burgundy/65 mt-0.5">
                    Featured Piece &bull;{" "}
                    {formatProductPrice(featuredPiece, currency)}
                  </p>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
