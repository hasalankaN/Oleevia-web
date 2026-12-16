import React from "react";

import { NewArrivalsSection } from "@/components/customer/sections/NewArrivalsSection";

interface NewArrivalsPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function NewArrivalsPage({
  searchParams,
}: NewArrivalsPageProps) {
  const resolvedParams = await searchParams;

  return (
    <NewArrivalsSection
      isStandalonePage
      initialCategory={resolvedParams.category}
    />
  );
}
