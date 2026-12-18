"use client";

import React, { useState } from "react";

import {
  CheckCircle2,
  Eye,
  Lock,
  Search,
  X,
  XCircle,
} from "lucide-react";

import { ORDER_STATUS_STEPS } from "@/data/products";
import { useStorefrontStore } from "@/store/storefrontStore";
import type { OrderDecision, OrderStatus } from "@/types/product";

type AdminOrderFilter = "All" | "Pending Review" | OrderStatus;

function getDecisionBadgeClass(decision: OrderDecision): string {
  if (decision === "Accepted") {
    return "bg-emerald-50 text-emerald-800 border-emerald-200";
  }
  if (decision === "Rejected") {
    return "bg-red-50 text-red-800 border-red-200";
  }

  return "bg-amber-50 text-amber-800 border-amber-200";
}

export function AdminOrdersView() {
  const orders = useStorefrontStore((s) => s.orders);
  const updateOrderStatus = useStorefrontStore((s) => s.updateOrderStatus);
  const reviewOrderPayment = useStorefrontStore((s) => s.reviewOrderPayment);
  const showToast = useStorefrontStore((s) => s.showToast);

  const [statusFilter, setStatusFilter] = useState<AdminOrderFilter>("All");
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
  const [reviewNote, setReviewNote] = useState("");
  const [slipLightboxUrl, setSlipLightboxUrl] = useState<string | null>(null);
  const [inspectedOrderIds, setInspectedOrderIds] = useState<
    Record<string, boolean>
  >({});

  const pendingReviewCount = orders.filter(
    (o) => (o.orderDecision ?? "Pending") === "Pending"
  ).length;

  const filteredOrders = orders.filter((order) => {
    const matchStatus =
      statusFilter === "All"
        ? true
        : statusFilter === "Pending Review"
          ? (order.orderDecision ?? "Pending") === "Pending"
          : order.status === statusFilter;

    const matchSearch =
      order.id.toLowerCase().includes(search.toLowerCase()) ||
      order.customerName.toLowerCase().includes(search.toLowerCase()) ||
      order.customerEmail.toLowerCase().includes(search.toLowerCase()) ||
      (order.paymentMethod ?? "").toLowerCase().includes(search.toLowerCase());

    return matchStatus && matchSearch;
  });

  const activeOrder =
    orders.find((o) => o.id === selectedOrderId) ?? filteredOrders[0];

  const isBankTransfer =
    activeOrder?.paymentMethod === "Online Bank Transfer";
  const isSlipInspected = activeOrder
    ? Boolean(inspectedOrderIds[activeOrder.id])
    : false;
  const canAcceptActiveOrder = activeOrder
    ? activeOrder.orderDecision !== "Accepted" &&
      (!isBankTransfer ||
        (Boolean(activeOrder.bankSlipImage) && isSlipInspected))
    : false;
  const isTrackingLocked = Boolean(
    activeOrder &&
      isBankTransfer &&
      (activeOrder.orderDecision ?? "Pending") !== "Accepted"
  );

  const markSlipInspected = (orderId: string, inspected = true) => {
    setInspectedOrderIds((prev) => ({ ...prev, [orderId]: inspected }));
  };

  const handleOpenSlipLightbox = (orderId: string, slipUrl: string) => {
    setSlipLightboxUrl(slipUrl);
    markSlipInspected(orderId, true);
  };

  const handleSelectOrder = (
    id: string,
    status: OrderStatus,
    trackingCode: string
  ) => {
    setSelectedOrderId(id);
    setDraftStatus(status);
    setDraftTracking(trackingCode);
    setDraftNote("");
    setReviewNote("");
  };

  const handleUpdateOrder = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!activeOrder) return;

    if (isTrackingLocked && draftStatus !== "Order Placed") {
      showToast(
        "Verify the bank receipt/slip and accept the order before advancing tracking"
      );

      return;
    }

    updateOrderStatus(activeOrder.id, draftStatus, draftTracking, draftNote);
    setDraftNote("");
    showToast(`Order ${activeOrder.id} updated to ${draftStatus}`);
  };

  const handleReviewDecision = (decision: Exclude<OrderDecision, "Pending">) => {
    if (!activeOrder) return;

    if (decision === "Accepted" && isBankTransfer) {
      if (!activeOrder.bankSlipImage) {
        showToast("Cannot accept: no bank transfer slip attached");

        return;
      }

      if (!isSlipInspected) {
        showToast("Please inspect the uploaded receipt/slip before accepting");

        return;
      }
    }

    reviewOrderPayment(activeOrder.id, decision, reviewNote);
    if (decision === "Accepted" && activeOrder.status === "Order Placed") {
      setDraftStatus("Atelier Tailoring");
    }
    setReviewNote("");
    showToast(
      decision === "Accepted"
        ? `Order ${activeOrder.id} accepted`
        : `Order ${activeOrder.id} rejected`
    );
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div>
        <span className="text-[10px] uppercase tracking-[0.26em] text-blush-400 font-semibold">
          Fulfillment &amp; Payment Verification
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl text-burgundy mt-1">
          Order Tracking &amp; Slip Review
        </h1>
        <p className="text-xs sm:text-sm text-burgundy/70 mt-1">
          Inspect payment methods, view &amp; verify uploaded bank transfer
          receipts/slips before accepting orders, and update live parcel
          tracking.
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
            placeholder="Search by Order ID, name, email, or payment..."
            className="w-full pl-10 pr-4 py-2.5 rounded-full bg-blush-100/70 border border-burgundy/15 text-sm text-burgundy placeholder-burgundy/45 focus:outline-none focus:border-burgundy"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0">
          {(["All", "Pending Review", ...ORDER_STATUS_STEPS] as const).map(
            (status) => (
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
                {status === "Pending Review" && pendingReviewCount > 0
                  ? ` (${pendingReviewCount})`
                  : ""}
              </button>
            )
          )}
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
              const decision = order.orderDecision ?? "Pending";
              const paymentMethod = order.paymentMethod ?? "Cash on Delivery";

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
                  <div className="flex flex-wrap items-center gap-1.5 mt-2">
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full ${
                        isSelected
                          ? "bg-blush-100/15 text-blush-100"
                          : "bg-blush-50 text-burgundy/80 border border-burgundy/10"
                      }`}
                    >
                      {paymentMethod}
                    </span>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full border ${
                        isSelected
                          ? "bg-blush-50 text-burgundy border-transparent font-semibold"
                          : getDecisionBadgeClass(decision)
                      }`}
                    >
                      {decision === "Pending" ? "Pending Approval" : decision}
                    </span>
                    {order.bankSlipImage && (
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full ${
                          isSelected
                            ? "bg-[#E6C88A] text-burgundy font-semibold"
                            : "bg-burgundy/10 text-burgundy font-medium"
                        }`}
                      >
                        Slip Attached
                      </span>
                    )}
                  </div>
                  <p
                    className={`text-[11px] mt-1.5 ${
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

        {/* Order Inspector, Bank Slip Verification & Status Updater */}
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

              {/* Payment & Bank Slip Review Card */}
              <div className="p-4 sm:p-5 rounded-2xl bg-blush-50 border border-burgundy/15 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-burgundy/60 font-semibold block">
                      Payment &amp; Receipt Approval
                    </span>
                    <p className="font-serif text-xl text-burgundy mt-0.5">
                      {activeOrder.paymentMethod ?? "Cash on Delivery"}
                    </p>
                    <p className="text-xs text-burgundy/70 mt-0.5">
                      Payment Status:{" "}
                      <strong className="text-burgundy">
                        {activeOrder.paymentStatus ?? "Pay on Delivery"}
                      </strong>
                    </p>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-[11px] uppercase tracking-widest font-semibold border ${getDecisionBadgeClass(
                      activeOrder.orderDecision ?? "Pending"
                    )}`}
                  >
                    {(activeOrder.orderDecision ?? "Pending") === "Pending"
                      ? "Pending Review"
                      : activeOrder.orderDecision}
                  </span>
                </div>

                {/* Uploaded Bank Slip Viewer */}
                {isBankTransfer && (
                  <div className="p-3.5 rounded-xl bg-blush-100/70 border border-burgundy/10 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] uppercase tracking-widest font-semibold text-burgundy">
                        Uploaded Bank Receipt / Slip
                      </span>
                      {activeOrder.bankSlipImage && (
                        <button
                          type="button"
                          onClick={() =>
                            handleOpenSlipLightbox(
                              activeOrder.id,
                              activeOrder.bankSlipImage ?? ""
                            )
                          }
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-burgundy underline hover:opacity-75"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View Full Receipt / Slip</span>
                        </button>
                      )}
                    </div>

                    {activeOrder.bankSlipImage ? (
                      <>
                        <div className="flex flex-col sm:flex-row gap-3 items-start">
                          <img
                            src={activeOrder.bankSlipImage}
                            alt={`Bank slip for ${activeOrder.id}`}
                            onClick={() =>
                              handleOpenSlipLightbox(
                                activeOrder.id,
                                activeOrder.bankSlipImage ?? ""
                              )
                            }
                            className="w-28 h-36 object-cover rounded-xl border border-burgundy/20 bg-blush-200 cursor-pointer hover:opacity-90 transition shrink-0"
                          />
                          <div className="space-y-2 text-xs text-burgundy/75 leading-relaxed">
                            <p>
                              Click the receipt/slip to view full-size and verify
                              the transfer amount (
                              <strong className="text-burgundy">
                                ${activeOrder.totalUSD}
                              </strong>
                              ) before accepting this order.
                            </p>
                            {activeOrder.orderDecision !== "Accepted" && (
                              <label className="flex items-center gap-2 text-xs font-medium text-burgundy cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={isSlipInspected}
                                  onChange={(e) =>
                                    markSlipInspected(
                                      activeOrder.id,
                                      e.target.checked
                                    )
                                  }
                                  className="rounded border-burgundy/30"
                                />
                                <span>
                                  I have viewed the receipt/slip &amp; verified
                                  the bank transfer
                                </span>
                              </label>
                            )}
                          </div>
                        </div>
                      </>
                    ) : (
                      <p className="text-xs text-red-700">
                        No bank transfer receipt/slip was attached to this
                        order. Cannot accept until slip is provided.
                      </p>
                    )}
                  </div>
                )}

                {/* Accept / Reject Controls */}
                <div className="space-y-2.5 pt-1 border-t border-burgundy/10">
                  <input
                    type="text"
                    value={reviewNote}
                    onChange={(e) => setReviewNote(e.target.value)}
                    placeholder="Optional admin verification / rejection note..."
                    className="w-full px-3.5 py-2 rounded-xl bg-blush-100/60 border border-burgundy/20 text-xs text-burgundy placeholder-burgundy/45 focus:outline-none focus:border-burgundy"
                  />
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleReviewDecision("Accepted")}
                      disabled={!canAcceptActiveOrder}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-burgundy text-blush-100 text-xs uppercase tracking-[0.16em] font-medium hover:bg-burgundy-dark disabled:opacity-45 transition"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>
                        {isBankTransfer
                          ? "Verify Slip & Accept Order"
                          : "Accept Order"}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleReviewDecision("Rejected")}
                      disabled={activeOrder.orderDecision === "Rejected"}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-red-300 bg-red-50 text-red-800 text-xs uppercase tracking-[0.16em] font-medium hover:bg-red-100 disabled:opacity-45 transition"
                    >
                      <XCircle className="w-4 h-4" />
                      <span>Reject Order</span>
                    </button>
                  </div>
                </div>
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
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xs uppercase tracking-[0.2em] text-burgundy font-semibold">
                    Update Tracking Progress
                  </h3>
                  {isTrackingLocked && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
                      <Lock className="w-3 h-3" />
                      <span>Verify slip &amp; accept first</span>
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1">
                      Tracking Stage
                    </label>
                    <select
                      value={draftStatus}
                      disabled={isTrackingLocked}
                      onChange={(e) =>
                        setDraftStatus(e.target.value as OrderStatus)
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-blush-100/60 border border-burgundy/20 text-sm text-burgundy focus:outline-none focus:border-burgundy disabled:opacity-50"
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
                  disabled={isTrackingLocked}
                  className="w-full sm:w-auto px-7 py-3 rounded-full bg-burgundy text-blush-100 text-xs uppercase tracking-[0.2em] font-medium hover:bg-burgundy-dark disabled:opacity-45 transition"
                >
                  Save &amp; Notify Customer
                </button>
              </form>
            </div>
          ) : null}
        </div>
      </div>

      {/* Slip Lightbox Modal */}
      {slipLightboxUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setSlipLightboxUrl(null)}
            className="absolute inset-0 bg-burgundy/70 backdrop-blur-sm"
          />
          <div className="relative z-10 max-w-xl w-full bg-blush-50 rounded-3xl p-4 shadow-2xl border border-burgundy/20 space-y-3">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-burgundy">
                Bank Receipt / Slip Preview
              </span>
              <button
                type="button"
                onClick={() => setSlipLightboxUrl(null)}
                aria-label="Close slip preview"
                className="p-1.5 rounded-full hover:bg-burgundy/10 text-burgundy"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={slipLightboxUrl}
              alt="Full bank transfer slip"
              className="w-full max-h-[75dvh] object-contain rounded-2xl bg-blush-100"
            />
          </div>
        </div>
      )}
    </div>
  );
}
