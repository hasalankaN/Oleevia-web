import React from "react";

import { ProductDetailSection } from "@/components/customer/sections/ProductDetailSection";

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { id } = await params;

  return <ProductDetailSection productId={Number(id)} />;
}
