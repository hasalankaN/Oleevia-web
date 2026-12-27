"use client";

import React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Boxes,
  DollarSign,
  FolderKanban,
  Package,
  ShoppingBag,
} from "lucide-react";

import { useAdminDashboard } from "@/hooks/useAdminAuth";
import { useAdminSettings } from "@/hooks/useAdminManagement";
import { getApiErrorMessage } from "@/utils/axios";
import { formatPrice } from "@/lib/money";

export function AdminDashboardView() {
  const { data, isLoading, isError, error, refetch } = useAdminDashboard();
  const { data: settings } = useAdminSettings();
  const exchangeRateLKR = settings?.exchangeRateLKR ?? 300;

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-56 animate-pulse rounded-lg bg-burgundy/10" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="h-28 animate-pulse rounded-2xl bg-burgundy/10"
            />
          ))}
        </div>
        <div className="h-72 animate-pulse rounded-2xl bg-burgundy/10" />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-sm text-red-700">
        <p className="font-medium">
          {getApiErrorMessage(error) || "Failed to load dashboard."}
        </p>
        <button
          type="button"
          onClick={() => refetch()}
          className="mt-3 rounded-lg bg-burgundy px-4 py-2 text-xs font-medium text-blush-100"
        >
          Retry
        </button>
      </div>
    );
  }

  const { kpis, recentOrders } = data;

  const cards = [
    {
      label: "Revenue (Accepted, ~LKR)",
      value: formatPrice(kpis.totalRevenueUSD, "LKR", exchangeRateLKR),
      icon: DollarSign,
      href: "/admin/orders?decision=Accepted",
    },
    {
      label: "Total Orders",
      value: String(kpis.totalOrders),
      icon: Package,
      href: "/admin/orders",
    },
    {
      label: "Active Orders",
      value: String(kpis.activeOrders),
      icon: Package,
      href: "/admin/orders",
    },
    {
      label: "Pending Verification",
      value: String(kpis.pendingVerificationOrders),
      icon: AlertTriangle,
      href: "/admin/orders?decision=Pending",
      highlight: kpis.pendingVerificationOrders > 0,
    },
    {
      label: "Categories",
      value: String(kpis.categoriesCount),
      icon: FolderKanban,
      href: "/admin/categories",
    },
    {
      label: "Products",
      value: String(kpis.productsCount),
      icon: ShoppingBag,
      href: "/admin/products",
    },
    {
      label: "Total Stock Units",
      value: String(kpis.totalStockUnits),
      icon: Boxes,
      href: "/admin/stock",
    },
    {
      label: "Low / Out of Stock",
      value: String(kpis.lowOrOutOfStockCount),
      icon: AlertTriangle,
      href: "/admin/stock",
      highlight: kpis.lowOrOutOfStockCount > 0,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl text-burgundy">Dashboard</h1>
        <p className="mt-1 text-sm text-burgundy/70">
          Live store performance overview. Revenue counts accepted orders only.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className={`group rounded-2xl border p-5 transition hover:shadow-md ${
                card.highlight
                  ? "border-amber-300 bg-amber-50/70"
                  : "border-burgundy/10 bg-white/80"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium uppercase tracking-wider text-burgundy/65">
                  {card.label}
                </span>
                <Icon className="h-4 w-4 text-burgundy/60" />
              </div>
              <p className="mt-3 font-serif text-3xl font-semibold text-burgundy">
                {card.value}
              </p>
            </Link>
          );
        })}
      </div>

      <div className="rounded-2xl border border-burgundy/10 bg-white/85 p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-serif text-xl text-burgundy">Recent Orders</h2>
          <Link
            href="/admin/orders"
            className="inline-flex items-center gap-1 text-xs font-medium text-burgundy hover:underline"
          >
            View all <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {recentOrders.length === 0 ? (
          <p className="py-8 text-center text-sm text-burgundy/60">
            No orders yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-burgundy/10 text-[11px] uppercase tracking-wider text-burgundy/60">
                  <th className="py-2.5 pr-4">Order ID</th>
                  <th className="py-2.5 pr-4">Customer</th>
                  <th className="py-2.5 pr-4">Payment</th>
                  <th className="py-2.5 pr-4">Decision</th>
                  <th className="py-2.5 pr-4">Status</th>
                  <th className="py-2.5 text-right">Total (LKR)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-burgundy/5">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-blush-50/60">
                    <td className="py-3 pr-4 font-medium text-burgundy">
                      {order.id}
                    </td>
                    <td className="py-3 pr-4 text-burgundy/80">
                      {order.customerName}
                    </td>
                    <td className="py-3 pr-4 text-burgundy/75">
                      {order.paymentMethod}
                    </td>
                    <td className="py-3 pr-4">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          order.orderDecision === "Accepted"
                            ? "bg-emerald-100 text-emerald-800"
                            : order.orderDecision === "Rejected"
                              ? "bg-red-100 text-red-700"
                              : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {order.orderDecision}
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-burgundy/80">
                      {order.status}
                    </td>
                    <td className="py-3 text-right font-medium text-burgundy">
                      LKR {Math.round(order.totalLKR).toLocaleString("en-LK")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
