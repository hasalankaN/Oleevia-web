import React from "react";

import { CollectionsSection } from "@/components/customer/sections/CollectionsSection";
import { MarqueeTicker } from "@/components/customer/sections/MarqueeTicker";

export default function CollectionsPage() {
  return (
    <>
      <CollectionsSection isStandalonePage />
      <MarqueeTicker />
    </>
  );
}
