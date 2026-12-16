import React from "react";

import { SparkleIcon } from "@/components/shared/SparkleIcon";

const MARQUEE_ITEMS = (
  <>
    <span>Timeless Silhouettes</span>
    <SparkleIcon className="w-3.5 h-3.5 text-blush-400 shrink-0" />
    <span className="font-serif italic text-base tracking-normal capitalize text-blush-200">
      Find your everyday elegance
    </span>
    <SparkleIcon className="w-3.5 h-3.5 text-blush-400 shrink-0" />
    <span>Artisanal Craftsmanship</span>
    <SparkleIcon className="w-3.5 h-3.5 text-blush-400 shrink-0" />
    <span>Complimentary Express Shipping Over $150</span>
    <SparkleIcon className="w-3.5 h-3.5 text-blush-400 shrink-0" />
  </>
);

export function MarqueeTicker() {
  return (
    <div className="marquee-wrapper bg-burgundy text-blush-100 py-3 sm:py-3.5 overflow-hidden border-y border-blush-400/20">
      <div className="marquee-track flex items-center space-x-8 sm:space-x-10 text-[11px] sm:text-xs uppercase tracking-[0.24em] sm:tracking-[0.28em] font-light">
        {MARQUEE_ITEMS}
        {MARQUEE_ITEMS}
      </div>
    </div>
  );
}
