"use client";

import React, { useState } from "react";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Boxes,
  FolderKanban,
  LayoutDashboard,
  Menu,
  Package,
  ShoppingBag,
  Sliders,
  Sparkles,
  Store,
  X,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { StoreToast } from "@/components/shared/StoreToast";

interface AdminLayoutClientProps {
  children: React.ReactNode;
}

export function AdminLayoutClient({ children }: AdminLayoutClientProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    {
      label: "Dashboard",
      href: "/admin/dashboard",
      icon: LayoutDashboard,
      active: pathname === "/admin/dashboard" || pathname === "/admin",
    },
    {
      label: "Categories",
      href: "/admin/categories",
      icon: FolderKanban,
      active: pathname === "/admin/categories",
    },
    {
      label: "Products",
      href: "/admin/products",
      icon: ShoppingBag,
      active: pathname === "/admin/products",
    },
    {
      label: "Stock",
      href: "/admin/stock",
      icon: Boxes,
      active: pathname === "/admin/stock",
    },
    {
      label: "Orders",
      href: "/admin/orders",
      icon: Package,
      active: pathname === "/admin/orders",
    },
    {
      label: "Stories",
      href: "/admin/stories",
      icon: Sparkles,
      active: pathname === "/admin/stories",
    },
    {
      label: "App Management",
      href: "/admin/app-management",
      icon: Sliders,
      active: pathname === "/admin/app-management",
    },
    {
      label: "Customer Storefront",
      href: "/customer",
      icon: Store,
      active: false,
    },
  ];

  return (
    <div className="oleevia-storefront fixed inset-0 flex w-full overflow-hidden bg-blush-50 text-burgundy">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-burgundy/10 bg-blush-100/60 lg:flex lg:flex-col">
        <div className="flex h-16 items-center border-b border-burgundy/10 px-6">
          <Link
            href="/admin/dashboard"
            className="flex items-center gap-2.5 font-semibold"
          >
            <span className="font-serif text-2xl tracking-tight text-burgundy">
              Oleeviya
            </span>
            <span className="rounded-full bg-burgundy px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-blush-100">
              Admin
            </span>
          </Link>
        </div>

        <nav className="flex-1 space-y-1.5 p-4">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                  item.active
                    ? "bg-burgundy text-blush-100 shadow-sm"
                    : "text-burgundy/75 hover:bg-blush-100 hover:text-burgundy"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-burgundy/10 p-4 text-xs text-burgundy/60">
          <p className="font-serif italic text-sm text-burgundy/80">
            Oleeviya Boutique Studio
          </p>
          <p className="mt-0.5">Live synced with storefront</p>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="absolute inset-0 bg-burgundy/35 backdrop-blur-sm"
          />
          <aside className="relative flex h-full w-72 flex-col border-r border-burgundy/10 bg-blush-100 shadow-2xl">
            <div className="flex h-16 items-center justify-between border-b border-burgundy/10 px-5">
              <Link
                href="/admin/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 font-semibold"
              >
                <span className="font-serif text-2xl text-burgundy">
                  Oleeviya
                </span>
                <span className="rounded-full bg-burgundy px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-blush-100">
                  Admin
                </span>
              </Link>
              <button
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close Admin Menu"
                className="rounded-full p-1.5 text-burgundy hover:bg-burgundy/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 space-y-1.5 p-4">
              {navItems.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                      item.active
                        ? "bg-burgundy text-blush-100"
                        : "text-burgundy/75 hover:bg-blush-50 hover:text-burgundy"
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between border-b border-burgundy/10 bg-blush-100/75 backdrop-blur-md px-4 md:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open Admin Menu"
              className="rounded-lg p-2 text-burgundy hover:bg-burgundy/10 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="text-xs uppercase tracking-[0.22em] font-semibold text-burgundy/80">
              Oleeviya Admin Portal
            </span>
          </div>

          <Link
            href="/customer"
            className="inline-flex items-center gap-1.5 rounded-full border border-burgundy/20 bg-blush-50 px-3.5 py-1.5 text-xs font-medium text-burgundy hover:bg-burgundy hover:text-blush-100 transition-colors"
          >
            <Store className="h-3.5 w-3.5" />
            <span>Storefront</span>
          </Link>
        </header>

        <main className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>

      <StoreToast />
    </div>
  );
}
