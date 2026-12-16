import React from "react";

import { CustomerLayoutShell } from "@/components/customer/layout/CustomerLayoutShell";

export default function CustomerLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <CustomerLayoutShell>{children}</CustomerLayoutShell>;
}
