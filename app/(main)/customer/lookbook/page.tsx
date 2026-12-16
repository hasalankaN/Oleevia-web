import React from "react";

import { LookbookSection } from "@/components/customer/sections/LookbookSection";
import { StoryHighlights } from "@/components/customer/sections/StoryHighlights";

export default function LookbookPage() {
  return (
    <>
      <StoryHighlights />
      <LookbookSection />
    </>
  );
}
