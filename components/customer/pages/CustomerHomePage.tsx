"use client";

import React from "react";

import { CollectionsSection } from "../sections/CollectionsSection";
import { HeroSection } from "../sections/HeroSection";
import { LookbookSection } from "../sections/LookbookSection";
import { MarqueeTicker } from "../sections/MarqueeTicker";
import { NewArrivalsSection } from "../sections/NewArrivalsSection";
import { StoryHighlights } from "../sections/StoryHighlights";

export function CustomerHomePage() {
  return (
    <>
      <StoryHighlights />
      <HeroSection />
      <MarqueeTicker />
      <CollectionsSection />
      <NewArrivalsSection limit={4} />
      <LookbookSection />
    </>
  );
}
