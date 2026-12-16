import React from "react";

import { CustomerLayoutShell } from "@/components/customer/layout/CustomerLayoutShell";
import { CustomerHomePage } from "@/components/customer/pages/CustomerHomePage";

export default function HomePage() {
  return (
    <CustomerLayoutShell>
      <CustomerHomePage />
    </CustomerLayoutShell>
  );
}
