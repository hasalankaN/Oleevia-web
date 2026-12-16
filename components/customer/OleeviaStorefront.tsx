"use client";

import React, { useEffect, useRef } from "react";

import { StorePreloader } from "@/components/shared/StorePreloader";
import { StoreToast } from "@/components/shared/StoreToast";
import { CartDrawer } from "./CartDrawer";
import { CollectionsSection } from "./CollectionsSection";
import { HeroSection } from "./HeroSection";
import { LookbookSection } from "./LookbookSection";
import { MarqueeTicker } from "./MarqueeTicker";
import { NewArrivalsSection } from "./NewArrivalsSection";
import { QuickViewModal } from "./QuickViewModal";
import { StoreFooter } from "./StoreFooter";
import { StoreNavbar } from "./StoreNavbar";
import { StoryHighlights } from "./StoryHighlights";
import { StoryOverlay } from "./StoryOverlay";
import { WishlistDrawer } from "./WishlistDrawer";

export function OleeviaStorefront() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = containerRef.current;

    if (!root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    const revealElements = root.querySelectorAll(".reveal-up, .img-curtain");

    revealElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="oleevia-storefront min-h-screen bg-blush-50 text-burgundy font-sans selection:bg-burgundy selection:text-blush-100 overflow-x-hidden"
    >
      <StorePreloader />
      <StoreNavbar />

      <main>
        <StoryHighlights />
        <HeroSection />
        <MarqueeTicker />
        <CollectionsSection />
        <NewArrivalsSection />
        <LookbookSection />
      </main>

      <StoreFooter />

      <CartDrawer />
      <WishlistDrawer />
      <QuickViewModal />
      <StoryOverlay />
      <StoreToast />
    </div>
  );
}
