"use client";

import React, { useEffect, useState } from "react";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import {
  Boxes,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  ShieldAlert,
  ShoppingBag,
  Sliders,
  Sparkles,
  Store,
  X,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { StoreToast } from "@/components/shared/StoreToast";
import {
  canAdminWrite,
  hasAdminPrivilege,
  useAdminLogout,
  useAdminMe,
} from "@/hooks/useAdminAuth";
import type { AdminPrivilege } from "@/types/api";

interface AdminLayoutClientProps {
  children: React.ReactNode;
}

interface AdminNavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  privilege?: AdminPrivilege;
  active: boolean;
}

function AdminAuthSkeleton() {
  return (
    <div className="oleevia-storefront fixed inset-0 flex w-full overflow-hidden bg-blush-50 text-burgundy">
      <aside className="hidden w-64 shrink-0 border-r border-burgundy/10 bg-blush-100/60 p-6 lg:flex lg:flex-col lg:gap-4">
        <div className="h-8 w-36 animate-pulse rounded-lg bg-burgundy/10" />
        <div className="mt-4 space-y-2.5">
          {Array.from({ length: 7 }).map((_, i) => (
            <div
              key={i}
              className="h-10 w-full animate-pulse rounded-xl bg-burgundy/10"
            />
          ))}
        </div>
      </aside>
      <div className="flex flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-burgundy/10 bg-blush-100/75 px-6">
          <div className="h-4 w-40 animate-pulse rounded bg-burgundy/10" />
          <div className="h-8 w-24 animate-pulse rounded-full bg-burgundy/10" />
        </header>
        <main className="flex-1 p-6 lg:p-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-28 animate-pulse rounded-2xl bg-burgundy/10"
              />
            ))}
          </div>
          <div className="mt-6 h-64 animate-pulse rounded-2xl bg-burgundy/10" />
        </main>
      </div>
    </div>
  );
}

export function AdminLayoutClient({ children }: AdminLayoutClientProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isLoginPage = pathname.startsWith("/admin/login");
  const { data: adminUser, isLoading, isError } = useAdminMe();
  const logoutMutation = useAdminLogout();

  useEffect(() => {
    if (isLoginPage) return;
    if (!isLoading && (!adminUser || isError)) {
      router.replace("/admin/login");
    }
  }, [adminUser, isError, isLoading, isLoginPage, router]);

  // Never wrap the login page with the auth guard or admin shell
  if (isLoginPage) {
    return (
      <>
        {children}
        <StoreToast />
      </>
    );
  }

  // While checking session or redirecting unauthenticated users, show skeleton only
  if (isLoading || !adminUser) {
    return <AdminAuthSkeleton />;
  }

  const allNavItems: AdminNavItem[] = [
    {
      label: "Dashboard",
      href: "/admin/dashboard",
      icon: LayoutDashboard,
      privilege: "dashboard",
      active: pathname === "/admin/dashboard" || pathname === "/admin",
    },
    {
      label: "Categories",
      href: "/admin/categories",
      icon: FolderKanban,
      privilege: "categories",
      active: pathname === "/admin/categories",
    },
    {
      label: "Products",
      href: "/admin/products",
      icon: ShoppingBag,
      privilege: "products",
      active: pathname === "/admin/products",
    },
    {
      label: "Stock",
      href: "/admin/stock",
      icon: Boxes,
      privilege: "stock",
      active: pathname === "/admin/stock",
    },
    {
      label: "Orders",
      href: "/admin/orders",
      icon: Package,
      privilege: "orders",
      active: pathname === "/admin/orders",
    },
    {
      label: "Stories",
      href: "/admin/stories",
      icon: Sparkles,
      privilege: "stories",
      active: pathname === "/admin/stories",
    },
    {
      label: "App Management",
      href: "/admin/app-management",
      icon: Sliders,
      privilege: "app_management",
      active: pathname === "/admin/app-management",
    },
    {
      label: "Customer Storefront",
      href: "/customer",
      icon: Store,
      active: false,
    },
  ];

  const navItems = allNavItems.filter(
    (item) => !item.privilege || hasAdminPrivilege(adminUser, item.privilege)
  );

  const currentNavItem = allNavItems.find((item) => item.active);
  const hasCurrentAccess =
    !currentNavItem?.privilege ||
    hasAdminPrivilege(adminUser, currentNavItem.privilege);
  const isReadOnlyViewer = !canAdminWrite(adminUser);

  const handleLogout = async () => {
    await logoutMutation.mutateAsync();
    router.replace("/admin/login");
  };

  return (
    <div
      data-admin-role={adminUser.role}
      data-admin-readonly={isReadOnlyViewer ? "true" : "false"}
      className="oleevia-storefront fixed inset-0 flex w-full overflow-hidden bg-blush-50 text-burgundy"
    >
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

        <div className="space-y-3 border-t border-burgundy/10 p-4 text-xs text-burgundy/60">
          <div>
            <p className="font-medium text-burgundy/90">{adminUser.name}</p>
            <p className="truncate">{adminUser.email}</p>
            <span className="mt-1 inline-block rounded-full bg-burgundy/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-burgundy">
              {adminUser.role}
            </span>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            disabled={logoutMutation.isPending}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-burgundy/20 bg-blush-50 px-3 py-2 text-xs font-medium text-burgundy transition-colors hover:bg-burgundy hover:text-blush-100 disabled:opacity-60"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>{logoutMutation.isPending ? "Logging out..." : "Logout"}</span>
          </button>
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

            <div className="border-t border-burgundy/10 p-4">
              <button
                type="button"
                onClick={handleLogout}
                disabled={logoutMutation.isPending}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-burgundy/20 bg-blush-50 px-3 py-2 text-xs font-medium text-burgundy transition-colors hover:bg-burgundy hover:text-blush-100 disabled:opacity-60"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>
                  {logoutMutation.isPending ? "Logging out..." : "Logout"}
                </span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between border-b border-burgundy/10 bg-blush-100/75 px-4 backdrop-blur-md md:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open Admin Menu"
              className="rounded-lg p-2 text-burgundy hover:bg-burgundy/10 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-burgundy/80">
              Oleeviya Admin Portal
            </span>
            {isReadOnlyViewer ? (
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-800">
                Read-only
              </span>
            ) : null}
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/customer"
              className="inline-flex items-center gap-1.5 rounded-full border border-burgundy/20 bg-blush-50 px-3.5 py-1.5 text-xs font-medium text-burgundy transition-colors hover:bg-burgundy hover:text-blush-100"
            >
              <Store className="h-3.5 w-3.5" />
              <span>Storefront</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              disabled={logoutMutation.isPending}
              className="hidden items-center gap-1.5 rounded-full border border-burgundy/20 bg-blush-50 px-3.5 py-1.5 text-xs font-medium text-burgundy transition-colors hover:bg-burgundy hover:text-blush-100 disabled:opacity-60 sm:inline-flex"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8">
          {hasCurrentAccess ? (
            children
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-burgundy/15 bg-white/80 px-6 py-16 text-center">
              <ShieldAlert className="mb-3 h-10 w-10 text-burgundy/50" />
              <h2 className="font-serif text-2xl text-burgundy">No access</h2>
              <p className="mt-2 max-w-md text-sm text-burgundy/70">
                Your account ({adminUser.role}) does not have permission to view
                this section.
              </p>
            </div>
          )}
        </main>
      </div>

      <StoreToast />
    </div>
  );
}
