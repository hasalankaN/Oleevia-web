"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  ExternalLink,
  Search,
  X,
  XCircle,
} from "lucide-react";

import { canAdminWrite, useAdminMe } from "@/hooks/useAdminAuth";
import {
  getAllowedNextStatuses,
  ORDER_STATUS_FLOW,
  useAdminOrders,
  useReviewOrder,
  useUpdateOrderStatus,
} from "@/hooks/useAdminOrders";
import { AdminErrorInline } from "@/components/admin/AdminErrorInline";
import { useStorefrontStore } from "@/store/storefrontStore";
import { getApiErrorMessage } from "@/utils/axios";
import { formatPrice } from "@/lib/money";
import type {
  Order,
  OrderDecision,
  OrderStatus,
  PaymentMethod,
} from "@/types/api";

const PAGE_LIMIT = 15;

export function AdminOrdersView() {
  const { data: adminUser } = useAdminMe();
  const canWrite = canAdminWrite(adminUser);
  const showToast = useStorefrontStore((s) => s.showToast);

  const [statusFilter, setStatusFilter] = useState<OrderStatus | "">("");
  const [decisionFilter, setDecisionFilter] = useState<OrderDecision | "">("");
  const [paymentFilter, setPaymentFilter] = useState<PaymentMethod | "">("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [slipInspected, setSlipInspected] = useState(false);
  const [reviewNote, setReviewNote] = useState("");
  const [reviewError, setReviewError] = useState<unknown>(null);

  const [nextStatus, setNextStatus] = useState<OrderStatus>("Order Placed");
  const [trackingCode, setTrackingCode] = useState("");
  const [estimatedDelivery, setEstimatedDelivery] = useState("");
  const [statusNote, setStatusNote] = useState("");
  const [statusError, setStatusError] = useState<unknown>(null);

  const ordersQuery = useAdminOrders({
    status: statusFilter || undefined,
    decision: decisionFilter || undefined,
    paymentMethod: paymentFilter || undefined,
    search: search.trim() || undefined,
    page,
    limit: PAGE_LIMIT,
  });

  const reviewMutation = useReviewOrder();
  const statusMutation = useUpdateOrderStatus();

  const openOrder = (order: Order) => {
    setSelectedOrder(order);
    setSlipInspected(order.slipInspected);
    setReviewNote("");
    setReviewError(null);
    setNextStatus(order.status);
    setTrackingCode(order.trackingCode ?? "");
    setEstimatedDelivery(order.estimatedDelivery ?? "");
    setStatusNote("");
    setStatusError(null);
  };

  const handleReview = async (decision: "Accepted" | "Rejected") => {
    if (!selectedOrder || !canWrite) return;
    setReviewError(null);

    if (decision === "Accepted" && !slipInspected) {
      setReviewError(
        new Error("Please confirm you have inspected the bank slip first.")
      );
      return;
    }

    if (decision === "Rejected" && !reviewNote.trim()) {
      setReviewError(new Error("Please provide a note when rejecting an order."));
      return;
    }

    try {
      const { order } = await reviewMutation.mutateAsync({
        orderId: selectedOrder.id,
        decision,
        slipInspected,
        note: reviewNote.trim() || undefined,
      });
      setSelectedOrder(order);
      showToast(`Order ${order.id} marked as ${decision}. Customer emailed.`);
    } catch (err) {
      setReviewError(err);
      showToast(getApiErrorMessage(err));
    }
  };

  const handleStatusSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrder || !canWrite) return;
    setStatusError(null);

    const confirmed = window.confirm(
      `Update order ${selectedOrder.id} to "${nextStatus}"? The customer will be emailed immediately.`
    );
    if (!confirmed) return;

    try {
      const { order } = await statusMutation.mutateAsync({
        orderId: selectedOrder.id,
        status: nextStatus,
        trackingCode: trackingCode.trim() || undefined,
        estimatedDelivery: estimatedDelivery.trim() || undefined,
        note: statusNote.trim() || undefined,
      });
      setSelectedOrder(order);
      setStatusNote("");
      showToast(`Order ${order.id} updated to ${order.status}.`);
    } catch (err) {
      setStatusError(err);
      showToast(getApiErrorMessage(err));
    }
  };

  const total = ordersQuery.data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_LIMIT));
  const items = ordersQuery.data?.items ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl text-burgundy">Orders</h1>
        <p className="mt-1 text-sm text-burgundy/70">
          Review bank transfer slips, update fulfillment statuses, and track
          order timelines.
        </p>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 gap-3 rounded-2xl border border-burgundy/10 bg-white/80 p-4 md:grid-cols-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-burgundy/40" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search ID, name, email..."
            className="w-full rounded-xl border border-burgundy/15 bg-white py-2 pl-9 pr-3 text-xs text-burgundy focus:border-burgundy focus:outline-none"
          />
        </div>

        <select
          value={decisionFilter}
          onChange={(e) => {
            setDecisionFilter(e.target.value as OrderDecision | "");
            setPage(1);
          }}
          className="rounded-xl border border-burgundy/15 bg-white px-3 py-2 text-xs text-burgundy focus:border-burgundy focus:outline-none"
        >
          <option value="">All Decisions</option>
          <option value="Pending">Pending Verification</option>
          <option value="Accepted">Accepted</option>
          <option value="Rejected">Rejected</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value as OrderStatus | "");
            setPage(1);
          }}
          className="rounded-xl border border-burgundy/15 bg-white px-3 py-2 text-xs text-burgundy focus:border-burgundy focus:outline-none"
        >
          <option value="">All Statuses</option>
          {ORDER_STATUS_FLOW.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <select
          value={paymentFilter}
          onChange={(e) => {
            setPaymentFilter(e.target.value as PaymentMethod | "");
            setPage(1);
          }}
          className="rounded-xl border border-burgundy/15 bg-white px-3 py-2 text-xs text-burgundy focus:border-burgundy focus:outline-none"
        >
          <option value="">All Payment Methods</option>
          <option value="Cash on Delivery">Cash on Delivery</option>
          <option value="Online Bank Transfer">Online Bank Transfer</option>
          <option value="Card">Card</option>
        </select>
      </div>

      {ordersQuery.isError ? (
        <AdminErrorInline error={ordersQuery.error} />
      ) : null}

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-burgundy/10 bg-white/85 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-burgundy/10 bg-blush-100/40 text-[11px] uppercase tracking-wider text-burgundy/65">
                <th className="px-4 py-3">Order ID</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Payment</th>
                <th className="px-4 py-3">Decision</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Total</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-burgundy/5">
              {ordersQuery.isLoading ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-10 text-center text-burgundy/60"
                  >
                    Loading orders...
                  </td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-10 text-center text-burgundy/60"
                  >
                    No orders found.
                  </td>
                </tr>
              ) : (
                items.map((order) => (
                  <tr key={order.id} className="hover:bg-blush-50/50">
                    <td className="px-4 py-3 font-medium text-burgundy">
                      {order.id}
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-burgundy">
                        {order.customerName}
                      </p>
                      <p className="text-[11px] text-burgundy/60">
                        {order.customerEmail}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <p>{order.paymentMethod}</p>
                      <p className="text-[11px] text-burgundy/60">
                        {order.paymentStatus}
                      </p>
                    </td>
                    <td className="px-4 py-3">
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
                    <td className="px-4 py-3 text-burgundy/80">
                      {order.status}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <p className="font-medium">
                        {formatPrice(order.totalUSD, "USD")}
                      </p>
                      <p className="text-[11px] text-burgundy/60">
                        LKR {Math.round(order.totalLKR).toLocaleString()}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => openOrder(order)}
                        className="rounded-lg border border-burgundy/20 px-3 py-1.5 text-[11px] font-medium text-burgundy hover:bg-burgundy hover:text-blush-100"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between border-t border-burgundy/10 px-4 py-3 text-xs text-burgundy/70">
          <span>
            Page {page} of {totalPages} ({total} orders)
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded-lg border border-burgundy/20 px-3 py-1 disabled:opacity-40"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="rounded-lg border border-burgundy/20 px-3 py-1 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Order Drawer / Modal */}
      {selectedOrder ? (
        <div className="fixed inset-0 z-50 flex justify-end bg-burgundy/40 backdrop-blur-sm">
          <div className="flex h-full w-full max-w-xl flex-col overflow-y-auto bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between border-b border-burgundy/10 pb-4">
              <div>
                <h2 className="font-serif text-2xl text-burgundy">
                  {selectedOrder.id}
                </h2>
                <p className="text-xs text-burgundy/65">
                  {selectedOrder.paymentMethod} • {selectedOrder.paymentStatus}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="rounded-full p-1.5 text-burgundy hover:bg-blush-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-6 text-xs">
              <div className="rounded-xl bg-blush-50/70 p-4">
                <p className="font-semibold text-burgundy">Customer</p>
                <p className="mt-1">{selectedOrder.customerName}</p>
                <p className="text-burgundy/70">
                  {selectedOrder.customerEmail} • {selectedOrder.phone}
                </p>
                <p className="mt-1 text-burgundy/70">
                  {selectedOrder.shippingAddress}
                </p>
              </div>

              <div>
                <p className="mb-2 font-semibold text-burgundy">Items</p>
                <div className="space-y-2">
                  {selectedOrder.items.map((item, idx) => (
                    <div
                      key={`${item.productId}-${item.size}-${idx}`}
                      className="flex items-center justify-between rounded-lg border border-burgundy/10 p-2.5"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={item.image1}
                          alt={item.productName}
                          className="h-10 w-10 rounded object-cover"
                        />
                        <div>
                          <p className="font-medium text-burgundy">
                            {item.productName}
                          </p>
                          <p className="text-[11px] text-burgundy/60">
                            Size: {item.size} × {item.qty}
                          </p>
                        </div>
                      </div>
                      <span className="font-medium">
                        {formatPrice(item.unitPriceUSD * item.qty, "USD")}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-2 flex justify-between border-t border-burgundy/10 pt-2 font-semibold">
                  <span>Total</span>
                  <span>
                    {formatPrice(selectedOrder.totalUSD, "USD")} (LKR{" "}
                    {Math.round(selectedOrder.totalLKR).toLocaleString()})
                  </span>
                </div>
              </div>

              {/* Bank Slip Viewer & Review */}
              {selectedOrder.paymentMethod === "Online Bank Transfer" ? (
                <div className="space-y-3 rounded-xl border border-burgundy/15 p-4">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-burgundy">
                      Bank Transfer Slip Review
                    </p>
                    {selectedOrder.bankSlipImage ? (
                      <a
                        href={selectedOrder.bankSlipImage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-burgundy underline"
                      >
                        Open slip <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : null}
                  </div>

                  {selectedOrder.bankSlipImage ? (
                    <img
                      src={selectedOrder.bankSlipImage}
                      alt="Bank transfer slip"
                      className="max-h-48 w-full rounded-lg border border-burgundy/10 object-contain bg-blush-50"
                    />
                  ) : (
                    <p className="text-red-600">No bank slip uploaded.</p>
                  )}

                  {canWrite && selectedOrder.orderDecision === "Pending" ? (
                    <div className="space-y-3 pt-2">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={slipInspected}
                          onChange={(e) => setSlipInspected(e.target.checked)}
                          className="h-4 w-4 accent-burgundy"
                        />
                        <span>I have inspected the bank slip</span>
                      </label>
                      <textarea
                        value={reviewNote}
                        onChange={(e) => setReviewNote(e.target.value)}
                        rows={2}
                        placeholder="Note (required when rejecting)"
                        className="w-full rounded-lg border border-burgundy/20 p-2 text-xs focus:border-burgundy focus:outline-none"
                      />
                      <AdminErrorInline error={reviewError} />
                      <div className="flex gap-2">
                        <button
                          type="button"
                          disabled={reviewMutation.isPending || !slipInspected}
                          onClick={() => handleReview("Accepted")}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-2 font-medium text-white disabled:opacity-50"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Accept
                        </button>
                        <button
                          type="button"
                          disabled={reviewMutation.isPending}
                          onClick={() => handleReview("Rejected")}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-red-600 px-3 py-2 font-medium text-white disabled:opacity-50"
                        >
                          <XCircle className="h-3.5 w-3.5" />
                          Reject
                        </button>
                      </div>
                    </div>
                  ) : null}
                </div>
              ) : null}

              {/* Status Update */}
              {canWrite && selectedOrder.orderDecision !== "Rejected" ? (
                <form
                  onSubmit={handleStatusSubmit}
                  className="space-y-3 rounded-xl border border-burgundy/15 p-4"
                >
                  <p className="font-semibold text-burgundy">
                    Update Fulfillment Status
                  </p>
                  <p className="text-[11px] text-amber-700">
                    Customer will be emailed on every update.
                  </p>
                  <select
                    value={nextStatus}
                    onChange={(e) =>
                      setNextStatus(e.target.value as OrderStatus)
                    }
                    className="w-full rounded-lg border border-burgundy/20 px-3 py-2 text-xs"
                  >
                    {getAllowedNextStatuses(selectedOrder.status).map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={trackingCode}
                    onChange={(e) => setTrackingCode(e.target.value)}
                    placeholder="Tracking code (optional)"
                    className="w-full rounded-lg border border-burgundy/20 px-3 py-2 text-xs"
                  />
                  <input
                    type="date"
                    value={estimatedDelivery}
                    onChange={(e) => setEstimatedDelivery(e.target.value)}
                    className="w-full rounded-lg border border-burgundy/20 px-3 py-2 text-xs"
                  />
                  <textarea
                    value={statusNote}
                    onChange={(e) => setStatusNote(e.target.value)}
                    rows={2}
                    placeholder="Update note (optional)"
                    className="w-full rounded-lg border border-burgundy/20 p-2 text-xs"
                  />
                  <AdminErrorInline error={statusError} />
                  <button
                    type="submit"
                    disabled={statusMutation.isPending}
                    className="w-full rounded-lg bg-burgundy px-4 py-2 font-medium text-blush-100 disabled:opacity-50"
                  >
                    {statusMutation.isPending
                      ? "Updating..."
                      : "Save Status & Email Customer"}
                  </button>
                </form>
              ) : null}

              {/* Timeline */}
              <div>
                <p className="mb-2 font-semibold text-burgundy">Timeline</p>
                <div className="space-y-2 border-l-2 border-burgundy/15 pl-3">
                  {selectedOrder.timeline.map((entry, idx) => (
                    <div key={idx} className="space-y-0.5">
                      <p className="font-medium text-burgundy">
                        {entry.status}
                      </p>
                      {entry.note ? (
                        <p className="text-burgundy/75">{entry.note}</p>
                      ) : null}
                      <p className="text-[10px] text-burgundy/50">
                        {entry.timestamp}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
