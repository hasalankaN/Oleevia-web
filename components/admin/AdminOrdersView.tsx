"use client";

import React, { useState } from "react";

import { Search } from "lucide-react";

import { ORDER_STATUS_STEPS } from "@/data/products";
import { useStorefrontStore } from "@/store/storefrontStore";
import type { OrderStatus } from "@/types/product";

export function AdminOrdersView() {
  const orders = useStorefrontStore((s) => s.orders);
  const updateOrderStatus = useStorefrontStore((s) => s.updateOrderStatus);
  const showToast = useStorefrontStore((s) => s.showToast);

  const [statusFilter, setStatusFilter] = useState<"All" | OrderStatus>("All");
  const [search, setSearch] = useState("");
  const [selectedOrderId, setSelectedOrderId] = useState<string>(
    orders[0]?.id ?? ""
  );
  const [draftStatus, setDraftStatus] = useState<OrderStatus>(
    orders[0]?.status ?? "Order Placed"
  );
  const [draftTracking, setDraftTracking] = useState(
    orders[0]?.trackingCode ?? ""
  );
  const [draftNote, setDraftNote] = useState("");

  const filteredOrders = orders.filter((order) => {
    const matchStatus =
      statusFilter === "All" || order.status === statusFilter;
    const matchSearch =
      order.id.toLowerCase().includes(search.toLowerCase()) ||
      order.customerName.toLowerCase().includes(search.toLowerCase()) ||
      order.customerEmail.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const activeOrder =
    orders.find((o) => o.id === selectedOrderId) ?? filteredOrders[0];

  const handleSelectOrder = (
    id: string,
    status: OrderStatus,
    trackingCode: string
  ) => {
    setSelectedOrderId(id);
    setDraftStatus(status);
    setDraftTracking(trackingCode);
    setDraftNote("");
  };

  const handleUpdateOrder = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!activeOrder) return;

    updateOrderStatus(activeOrder.id, draftStatus, draftTracking, draftNote);
    setDraftNote("");
    showToast(`Order ${activeOrder.id} updated to ${draftStatus}`);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div>
        <span className="text-[10px] uppercase tracking-[0.26em] text-blush-400 font-semibold">
          Fulfillment &amp; Logistics
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl text-burgundy mt-1">
          Order Tracking Management
        </h1>
        <p className="text-xs sm:text-sm text-burgundy/70 mt-1">
          Update parcel stages and courier tracking numbers—customers see these
          updates live on their Order Tracking page.
        </p>
      </div>

      {/* Search & Status Filters */}
      <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-burgundy/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by Order ID, name, or email..."
            className="w-full pl-10 pr-4 py-2.5 rounded-full bg-blush-100/70 border border-burgundy/15 text-sm text-burgundy placeholder-burgundy/45 focus:outline-none focus:border-burgundy"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0">
          {(["All", ...ORDER_STATUS_STEPS] as const).map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`shrink-0 px-3.5 py-2 rounded-full text-[11px] uppercase tracking-wider font-medium transition ${
                statusFilter === status
                  ? "bg-burgundy text-blush-100"
                  : "bg-blush-100/70 text-burgundy border border-burgundy/15"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Orders List */}
        <div className="lg:col-span-5 space-y-3">
          {filteredOrders.length === 0 ? (
            <div className="p-8 rounded-2xl bg-blush-100/50 border border-burgundy/10 text-center text-sm text-burgundy/70">
              No matching orders found.
            </div>
          ) : (
            filteredOrders.map((order) => {
              const isSelected = activeOrder?.id === order.id;

              return (
                <button
                  key={order.id}
                  onClick={() =>
                    handleSelectOrder(
                      order.id,
                      order.status,
                      order.trackingCode
                    )
                  }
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
                      className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-widest ${
                        isSelected
                          ? "bg-blush-100/20 text-blush-100"
                          : "bg-blush-50 text-burgundy"
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                  <p className="font-serif text-lg mt-1">
                    {order.customerName} &bull; ${order.totalUSD}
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

        {/* Order Inspector & Status Updater */}
        <div className="lg:col-span-7">
          {activeOrder ? (
            <div className="p-5 sm:p-7 rounded-3xl bg-blush-100/60 border border-burgundy/15 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-burgundy/10 pb-4">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-blush-400 font-semibold">
                    Order Details
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl text-burgundy">
                    {activeOrder.id}
                  </h2>
                </div>
                <span className="text-xs text-burgundy/70">
                  Placed: {activeOrder.createdAt}
                </span>
              </div>

              {/* Customer Info */}
              <div className="p-4 rounded-2xl bg-blush-50 border border-burgundy/10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="uppercase tracking-widest text-burgundy/55 block">
                    Customer
                  </span>
                  <p className="font-medium text-burgundy text-sm mt-0.5">
                    {activeOrder.customerName}
                  </p>
                  <p className="text-burgundy/75">{activeOrder.customerEmail}</p>
                </div>
                <div>
                  <span className="uppercase tracking-widest text-burgundy/55 block">
                    Delivery Address
                  </span>
                  <p className="text-burgundy mt-0.5">
                    {activeOrder.shippingAddress}
                  </p>
                  <p className="text-burgundy/75">{activeOrder.phone}</p>
                </div>
              </div>

              {/* Items */}
              <div className="space-y-2.5">
                <h3 className="text-xs uppercase tracking-[0.2em] text-burgundy/70 font-semibold">
                  Items ({activeOrder.items.length})
                </h3>
                <div className="space-y-2">
                  {activeOrder.items.map((item, idx) => (
                    <div
                      key={`${item.id}-${item.size}-${idx}`}
                      className="flex items-center justify-between p-3 rounded-xl bg-blush-50 border border-burgundy/10 text-sm"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={item.image1}
                          alt={item.name}
                          className="w-10 h-12 rounded-lg object-cover bg-blush-200 shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-serif text-base text-burgundy truncate">
                            {item.name}
                          </p>
                          <p className="text-[11px] text-burgundy/65">
                            Size {item.size} &times; {item.qty}
                          </p>
                        </div>
                      </div>
                      <span className="font-serif text-base font-semibold text-burgundy shrink-0">
                        ${item.price * item.qty}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Live Status Update Form */}
              <form
                onSubmit={handleUpdateOrder}
                className="p-4 sm:p-5 rounded-2xl bg-blush-50 border border-burgundy/15 space-y-4"
              >
                <h3 className="text-xs uppercase tracking-[0.2em] text-burgundy font-semibold">
                  Update Tracking Progress
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1">
                      Tracking Stage
                    </label>
                    <select
                      value={draftStatus}
                      onChange={(e) =>
                        setDraftStatus(e.target.value as OrderStatus)
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-blush-100/60 border border-burgundy/20 text-sm text-burgundy focus:outline-none focus:border-burgundy"
                    >
                      {ORDER_STATUS_STEPS.map((step) => (
                        <option key={step} value={step}>
                          {step}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1">
                      Tracking Code
                    </label>
                    <input
                      type="text"
                      value={draftTracking}
                      onChange={(e) => setDraftTracking(e.target.value)}
                      placeholder="OLV-EXP-99012"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-blush-100/60 border border-burgundy/20 text-sm text-burgundy focus:outline-none focus:border-burgundy"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1">
                    Timeline Update Note (Optional)
                  </label>
                  <input
                    type="text"
                    value={draftNote}
                    onChange={(e) => setDraftNote(e.target.value)}
                    placeholder="e.g. Dispatched via DHL Express Colombo"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-blush-100/60 border border-burgundy/20 text-sm text-burgundy focus:outline-none focus:border-burgundy"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-7 py-3 rounded-full bg-burgundy text-blush-100 text-xs uppercase tracking-[0.2em] font-medium hover:bg-burgundy-dark transition"
                >
                  Save &amp; Notify Customer
                </button>
              </form>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
