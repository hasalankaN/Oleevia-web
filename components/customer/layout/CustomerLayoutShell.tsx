"use client";

import React, { useEffect, useRef } from "react";

import { usePathname } from "next/navigation";

import { StorePreloader } from "@/components/shared/StorePreloader";
import { StoreToast } from "@/components/shared/StoreToast";
import { ChristmasThemeOverlay } from "../effects/ChristmasThemeOverlay";
import { CartDrawer } from "../overlays/CartDrawer";
import { QuickViewModal } from "../overlays/QuickViewModal";
import { StoryOverlay } from "../overlays/StoryOverlay";
import { WishlistDrawer } from "../overlays/WishlistDrawer";
import { StoreFooter } from "./StoreFooter";
import { StoreNavbar } from "./StoreNavbar";

interface CustomerLayoutShellProps {
  children: React.ReactNode;
}

export function CustomerLayoutShell({ children }: CustomerLayoutShellProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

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
      { threshold: 0.08 }
    );

    const revealElements = root.querySelectorAll(".reveal-up, .img-curtain");

    revealElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [pathname]);

  return (
    <div
      ref={containerRef}
      className="oleevia-storefront min-h-screen flex flex-col bg-blush-50 text-burgundy font-sans selection:bg-burgundy selection:text-blush-100 overflow-x-hidden"
    >
      <StorePreloader />
      <StoreNavbar />

      <main className="flex-1">{children}</main>

      <StoreFooter />

      <CartDrawer />
      <WishlistDrawer />
      <QuickViewModal />
      <StoryOverlay />
      <ChristmasThemeOverlay />
      <StoreToast />
    </div>
  );
}
