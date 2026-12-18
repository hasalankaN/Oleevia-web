"use client";

import React, { useEffect, useState } from "react";

import Link from "next/link";

import { ORDER_STATUS_STEPS } from "@/data/products";
import {
  formatRawAmount,
  useStorefrontStore,
} from "@/store/storefrontStore";
import type { Order } from "@/types/product";

interface OrderTrackingSectionProps {
  initialOrderId?: string;
}

export function OrderTrackingSection({
  initialOrderId,
}: OrderTrackingSectionProps) {
  const customerUser = useStorefrontStore((s) => s.customerUser);
  const orders = useStorefrontStore((s) => s.orders);
  const currency = useStorefrontStore((s) => s.currency);

  const [lookupId, setLookupId] = useState(initialOrderId ?? "");
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(
    initialOrderId ?? null
  );

  useEffect(() => {
    if (initialOrderId) {
      setLookupId(initialOrderId);
      setSelectedOrderId(initialOrderId);
    }
  }, [initialOrderId]);

  const memberOrders = customerUser
    ? orders.filter(
        (o) =>
          o.customerEmail.toLowerCase() === customerUser.email.toLowerCase()
      )
    : [];

  const searchedOrder = lookupId.trim()
    ? orders.find(
        (o) => o.id.toLowerCase() === lookupId.trim().toLowerCase()
      )
    : undefined;

  const activeOrder: Order | undefined = selectedOrderId
    ? orders.find(
        (o) => o.id.toLowerCase() === selectedOrderId.toLowerCase()
      )
    : searchedOrder ?? memberOrders[0];

  const handleTrackSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!lookupId.trim()) return;
    setSelectedOrderId(lookupId.trim());
  };

  return (
    <section className="pt-28 pb-16 sm:pt-36 sm:pb-24 bg-blush-50 min-h-[75vh]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-burgundy/10 pb-6">
          <div>
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.28em] text-blush-400 font-medium">
              Atelier Parcel Tracking
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl text-burgundy mt-1">
              {customerUser ? "My Orders & Tracking" : "Track Your Order"}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            {customerUser ? (
              <Link
                href="/customer/account"
                className="px-4 py-2 rounded-full bg-blush-100 border border-burgundy/15 text-xs font-medium text-burgundy hover:bg-blush-200 transition"
              >
                Signed in: {customerUser.name}
              </Link>
            ) : (
              <Link
                href="/customer/account"
                className="px-4 py-2 rounded-full border border-burgundy/25 text-xs uppercase tracking-[0.16em] font-medium text-burgundy hover:bg-burgundy hover:text-blush-100 transition"
              >
                Sign In to View All Orders
              </Link>
            )}
          </div>
        </div>

        {/* Guest / Order ID Lookup Bar */}
        <form
          onSubmit={handleTrackSubmit}
          className="p-4 sm:p-5 rounded-3xl bg-blush-100/70 border border-burgundy/10 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center"
        >
          <input
            type="text"
            value={lookupId}
            onChange={(e) => setLookupId(e.target.value)}
            placeholder="Enter Order ID (e.g. OLV-2026-1042)"
            className="flex-1 px-4 py-3 rounded-xl bg-blush-50 border border-burgundy/20 text-sm text-burgundy placeholder-burgundy/45 focus:outline-none focus:border-burgundy"
          />
          <button
            type="submit"
            className="btn-liquid-dark px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-medium shrink-0"
          >
            Track Order
          </button>
        </form>

        {!customerUser && (
          <div className="flex flex-wrap items-center gap-2 text-xs text-burgundy/75">
            <span>Quick demo lookup:</span>
            {orders.slice(0, 3).map((sample) => (
              <button
                key={sample.id}
                type="button"
                onClick={() => {
                  setLookupId(sample.id);
                  setSelectedOrderId(sample.id);
                }}
                className="px-3 py-1 rounded-full bg-blush-100 border border-burgundy/15 text-[11px] font-medium text-burgundy hover:bg-burgundy hover:text-blush-100 transition"
              >
                {sample.id}
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Member Orders List */}
          {customerUser && (
            <div className="lg:col-span-4 space-y-3">
              <h2 className="text-xs uppercase tracking-[0.22em] text-burgundy/70 font-semibold">
                Your Orders ({memberOrders.length})
              </h2>

              {memberOrders.length === 0 ? (
                <div className="p-6 rounded-2xl bg-blush-100/60 border border-burgundy/10 text-center space-y-3">
                  <p className="font-serif italic text-xl text-burgundy">
                    No orders yet for {customerUser.email}
                  </p>
                  <Link
                    href="/customer/new-arrivals"
                    className="inline-block px-5 py-2.5 rounded-full bg-burgundy text-blush-100 text-[11px] uppercase tracking-widest"
                  >
                    Shop Collection
                  </Link>
                </div>
              ) : (
                memberOrders.map((order) => {
                  const isSelected = activeOrder?.id === order.id;

                  return (
                    <button
                      key={order.id}
                      onClick={() => {
                        setSelectedOrderId(order.id);
                        setLookupId(order.id);
                      }}
                      className={`w-full text-left p-4 rounded-2xl border transition ${
                        isSelected
                          ? "bg-burgundy text-blush-100 border-burgundy shadow-md"
                          : "bg-blush-100/60 text-burgundy border-burgundy/10 hover:border-burgundy/35"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold tracking-wider">
                          {order.id}
                        </span>
                        <span
                          className={`text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-full ${
                            isSelected
                              ? "bg-blush-100/20 text-blush-100"
                              : "bg-blush-50 text-burgundy"
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                      <p
                        className={`font-serif text-lg mt-1 ${
                          isSelected ? "text-blush-100" : "text-burgundy"
                        }`}
                      >
                        {formatRawAmount(order.totalUSD, currency)}
                      </p>
                      <p
                        className={`text-[11px] mt-0.5 ${
                          isSelected ? "text-blush-200/80" : "text-burgundy/65"
                        }`}
                      >
                        {order.createdAt} &bull; {order.items.length}{" "}
                        {order.items.length === 1 ? "item" : "items"}
                      </p>
                    </button>
                  );
                })
              )}
            </div>
          )}

          {/* Active Order Tracking Details */}
          <div
            className={
              customerUser ? "lg:col-span-8" : "lg:col-span-12"
            }
          >
            {activeOrder ? (
              <div className="p-6 sm:p-8 rounded-3xl bg-blush-100/60 border border-burgundy/15 space-y-8">
                {/* Summary Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-burgundy/10 pb-6">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.24em] text-blush-400 font-semibold">
                      Order Reference
                    </span>
                    <h2 className="font-serif text-3xl text-burgundy mt-0.5">
                      {activeOrder.id}
                    </h2>
                    <p className="text-xs text-burgundy/70 mt-1">
                      Placed on {activeOrder.createdAt} &bull; Est. Delivery:{" "}
                      <strong className="font-medium text-burgundy">
                        {activeOrder.estimatedDelivery}
                      </strong>
                    </p>
                  </div>

                  <div className="sm:text-right space-y-1">
                    <span className="inline-block px-3.5 py-1 rounded-full bg-burgundy text-blush-100 text-[11px] uppercase tracking-widest font-medium">
                      {activeOrder.status}
                    </span>
                    <p className="text-xs text-burgundy/75">
                      Tracking:{" "}
                      <span className="font-semibold text-burgundy">
                        {activeOrder.trackingCode}
                      </span>
                    </p>
                  </div>
                </div>

                {/* 5-Stage Progress Stepper */}
                <div className="space-y-3">
                  <h3 className="text-xs uppercase tracking-[0.22em] text-burgundy/70 font-semibold">
                    Live Parcel Progress
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                    {ORDER_STATUS_STEPS.map((step, idx) => {
                      const currentIdx = ORDER_STATUS_STEPS.indexOf(
                        activeOrder.status
                      );
                      const isDone = idx <= currentIdx;
                      const isCurrent = idx === currentIdx;

                      return (
                        <div
                          key={step}
                          className={`p-3.5 rounded-2xl border transition ${
                            isCurrent
                              ? "bg-burgundy text-blush-100 border-burgundy shadow-sm"
                              : isDone
                                ? "bg-blush-50 text-burgundy border-burgundy/25"
                                : "bg-blush-50/40 text-burgundy/45 border-burgundy/10"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-[10px] font-semibold">
                              0{idx + 1}
                            </span>
                            <span
                              className={`w-2 h-2 rounded-full ${
                                isCurrent
                                  ? "bg-blush-100 animate-pulse"
                                  : isDone
                                    ? "bg-burgundy"
                                    : "bg-burgundy/20"
                              }`}
                            />
                          </div>
                          <p className="text-xs font-medium leading-snug">
                            {step}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Items & Shipping Split */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  <div className="space-y-3">
                    <h3 className="text-xs uppercase tracking-[0.22em] text-burgundy/70 font-semibold">
                      Garments in Parcel
                    </h3>
                    <div className="space-y-3">
                      {activeOrder.items.map((item, idx) => (
                        <div
                          key={`${item.id}-${item.size}-${idx}`}
                          className="flex gap-3 p-3 rounded-2xl bg-blush-50 border border-burgundy/10"
                        >
                          <img
                            src={item.image1}
                            alt={item.name}
                            className="w-14 h-18 object-cover rounded-xl bg-blush-200 shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="font-serif text-base text-burgundy truncate">
                              {item.name}
                            </p>
                            <p className="text-[11px] text-burgundy/65">
                              Size {item.size} &bull; Qty {item.qty}
                            </p>
                            <p className="font-serif text-sm font-semibold text-burgundy mt-0.5">
                              {formatRawAmount(item.price * item.qty, currency)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 rounded-2xl bg-blush-50 border border-burgundy/10 space-y-1.5">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs uppercase tracking-[0.2em] text-burgundy/60 font-semibold">
                          Payment &amp; Approval
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-blush-100 text-[10px] uppercase tracking-wider font-semibold text-burgundy">
                          {(activeOrder.orderDecision ?? "Pending") === "Pending"
                            ? "Pending Review"
                            : activeOrder.orderDecision}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-burgundy">
                        {activeOrder.paymentMethod ?? "Cash on Delivery"}
                      </p>
                      <p className="text-xs text-burgundy/75">
                        Status: {activeOrder.paymentStatus ?? "Pay on Delivery"}
                      </p>
                      {activeOrder.bankSlipImage && (
                        <div className="pt-2 flex items-center gap-2.5">
                          <img
                            src={activeOrder.bankSlipImage}
                            alt="Uploaded payment slip"
                            className="w-12 h-14 object-cover rounded-lg border border-burgundy/15"
                          />
                          <span className="text-[11px] text-burgundy/70">
                            Bank transfer slip attached
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-4 rounded-2xl bg-blush-50 border border-burgundy/10 space-y-1.5">
                      <h3 className="text-xs uppercase tracking-[0.22em] text-burgundy/70 font-semibold">
                        Delivery Details
                      </h3>
                      <p className="text-sm font-medium text-burgundy">
                        {activeOrder.customerName}
                      </p>
                      <p className="text-xs text-burgundy/75">
                        {activeOrder.shippingAddress}
                      </p>
                      <p className="text-xs text-burgundy/70">
                        {activeOrder.phone} &bull; {activeOrder.customerEmail}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-blush-50 border border-burgundy/10 space-y-2.5">
                      <h3 className="text-xs uppercase tracking-[0.22em] text-burgundy/70 font-semibold">
                        Activity Timeline
                      </h3>
                      <div className="space-y-2.5">
                        {[...activeOrder.timeline].reverse().map((entry, i) => (
                          <div
                            key={i}
                            className="flex items-start justify-between gap-3 text-xs border-l-2 border-burgundy/25 pl-3"
                          >
                            <div>
                              <p className="font-semibold text-burgundy">
                                {entry.status}
                              </p>
                              <p className="text-burgundy/70 font-light">
                                {entry.note}
                              </p>
                            </div>
                            <span className="text-[10px] text-burgundy/55 shrink-0">
                              {entry.timestamp}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-10 rounded-3xl bg-blush-100/60 border border-burgundy/10 text-center space-y-3">
                <p className="font-serif italic text-2xl text-burgundy">
                  Enter an Order ID above to track your parcel
                </p>
                <p className="text-xs text-burgundy/70 max-w-md mx-auto">
                  If you placed an order while signed in, sign in to your
                  account to view all orders automatically.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
