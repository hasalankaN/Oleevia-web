"use client";

import React from "react";

import Link from "next/link";

import {
  Boxes,
  FolderKanban,
  Package,
  Plus,
  ShoppingBag,
  Snowflake,
  Sparkles,
  TrendingUp,
} from "lucide-react";

import { getStockStatus, getTotalStock } from "@/lib/stock";
import { useStorefrontStore } from "@/store/storefrontStore";

export function AdminDashboardView() {
  const categories = useStorefrontStore((s) => s.categories);
  const products = useStorefrontStore((s) => s.products);
  const stories = useStorefrontStore((s) => s.stories);
  const orders = useStorefrontStore((s) => s.orders);
  const appSettings = useStorefrontStore((s) => s.appSettings);

  const totalRevenue = orders.reduce((sum, o) => sum + o.totalUSD, 0);
  const activeOrders = orders.filter((o) => o.status !== "Delivered").length;
  const lowOrOutCount = products.filter(
    (p) => getStockStatus(getTotalStock(p)) !== "in_stock"
  ).length;
  const totalStockUnits = products.reduce(
    (sum, p) => sum + getTotalStock(p),
    0
  );

  const stats = [
    {
      label: "Total Revenue",
      value: `$${totalRevenue.toLocaleString()}`,
      sub: `${orders.length} total orders`,
      icon: TrendingUp,
      href: "/admin/orders",
    },
    {
      label: "Active Orders",
      value: String(activeOrders),
      sub: "Pending delivery",
      icon: Package,
      href: "/admin/orders",
    },
    {
      label: "Categories",
      value: String(categories.length),
      sub: "Live storefront edits",
      icon: FolderKanban,
      href: "/admin/categories",
    },
    {
      label: "Products",
      value: String(products.length),
      sub: `${totalStockUnits} total units in stock`,
      icon: ShoppingBag,
      href: "/admin/products",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.26em] text-blush-400 font-semibold">
            Boutique Overview
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-burgundy mt-1">
            Admin Dashboard
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/admin/app-management"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-blush-100 border border-burgundy/15 text-xs font-medium text-burgundy hover:bg-burgundy hover:text-blush-100 transition"
          >
            <Snowflake className="w-3.5 h-3.5" />
            <span>
              Christmas Theme: {appSettings.christmasThemeEnabled ? "ON" : "OFF"}
            </span>
          </Link>
          <Link
            href="/admin/stories"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-blush-100 border border-burgundy/15 text-xs font-medium text-burgundy hover:bg-burgundy hover:text-blush-100 transition"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Stories ({stories.length})</span>
          </Link>
          <Link
            href="/admin/stock"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-blush-100 border border-burgundy/15 text-xs font-medium text-burgundy hover:bg-burgundy hover:text-blush-100 transition"
          >
            <Boxes className="w-3.5 h-3.5" />
            <span>
              Stock Alerts ({lowOrOutCount})
            </span>
          </Link>
          <Link
            href="/admin/categories"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-blush-100 border border-burgundy/15 text-xs font-medium text-burgundy hover:bg-burgundy hover:text-blush-100 transition"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Category</span>
          </Link>
          <Link
            href="/admin/products"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-burgundy text-blush-100 text-xs font-medium hover:bg-burgundy-dark transition"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Product</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="p-5 sm:p-6 rounded-2xl bg-blush-100/70 border border-burgundy/10 hover:border-burgundy/30 transition space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-[0.2em] text-burgundy/70 font-medium">
                  {stat.label}
                </span>
                <div className="w-9 h-9 rounded-full bg-blush-50 flex items-center justify-center text-burgundy">
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <p className="font-serif text-3xl sm:text-4xl text-burgundy">
                {stat.value}
              </p>
              <p className="text-xs text-burgundy/65">{stat.sub}</p>
            </Link>
          );
        })}
      </div>

      {/* Recent Orders & Category Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 p-5 sm:p-6 rounded-3xl bg-blush-100/50 border border-burgundy/10 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl text-burgundy">Recent Orders</h2>
            <Link
              href="/admin/orders"
              className="text-xs uppercase tracking-widest text-burgundy/75 underline hover:text-burgundy"
            >
              Manage All
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-burgundy/10 text-[10px] uppercase tracking-[0.2em] text-burgundy/60">
                  <th className="pb-3 pr-4">Order ID</th>
                  <th className="pb-3 pr-4">Customer</th>
                  <th className="pb-3 pr-4">Total</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-burgundy/10">
                {orders.slice(0, 5).map((order) => (
                  <tr key={order.id}>
                    <td className="py-3.5 pr-4 font-semibold text-burgundy">
                      {order.id}
                    </td>
                    <td className="py-3.5 pr-4">
                      <p className="font-medium text-burgundy">
                        {order.customerName}
                      </p>
                      <p className="text-[11px] text-burgundy/60">
                        {order.customerEmail}
                      </p>
                    </td>
                    <td className="py-3.5 pr-4 font-serif text-base text-burgundy">
                      ${order.totalUSD}
                    </td>
                    <td className="py-3.5">
                      <span className="inline-block px-3 py-1 rounded-full bg-blush-50 border border-burgundy/15 text-[11px] font-medium text-burgundy">
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-4 p-5 sm:p-6 rounded-3xl bg-blush-100/50 border border-burgundy/10 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl text-burgundy">Categories</h2>
            <Link
              href="/admin/categories"
              className="text-xs uppercase tracking-widest text-burgundy/75 underline hover:text-burgundy"
            >
              Edit
            </Link>
          </div>

          <div className="space-y-3">
            {categories.map((cat) => {
              const count = products.filter(
                (p) => p.category === cat.name
              ).length;

              return (
                <div
                  key={cat.id}
                  className="flex items-center justify-between p-3 rounded-2xl bg-blush-50 border border-burgundy/10"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-10 h-10 rounded-xl object-cover bg-blush-200 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-medium text-sm text-burgundy truncate">
                        {cat.name}
                      </p>
                      <p className="text-[11px] text-burgundy/60 truncate">
                        {cat.tag}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-burgundy px-2.5 py-1 rounded-full bg-blush-100">
                    {count} pcs
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
