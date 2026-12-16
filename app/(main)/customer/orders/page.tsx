import React from "react";

import { OrderTrackingSection } from "@/components/customer/sections/OrderTrackingSection";

interface OrdersPageProps {
  searchParams: Promise<{ orderId?: string }>;
}

export default async function OrdersPage({ searchParams }: OrdersPageProps) {
  const resolved = await searchParams;

  return <OrderTrackingSection initialOrderId={resolved.orderId} />;
}
