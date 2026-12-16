"use client";

import React from "react";

import Link from "next/link";

export function AdminDashboardView() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-6">
      <div className="rounded-xl border border-border bg-card px-10 py-8 text-center shadow-sm space-y-4">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          Hello Admin
        </h1>
        <div>
          <Link
            href="/customer"
            className="inline-flex items-center rounded-md border border-border px-4 py-2 text-xs font-medium text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
          >
            View Customer Storefront
          </Link>
        </div>
      </div>
    </div>
  );
}

