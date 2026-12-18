"use client";

import React, { useEffect, useState } from "react";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { SHIPPING_THRESHOLD_USD } from "@/data/products";
import {
  formatRawAmount,
  useStorefrontStore,
} from "@/store/storefrontStore";
import type { PaymentMethod } from "@/types/product";
import { PaymentMethodSelector } from "../checkout/PaymentMethodSelector";

export function BagCheckoutSection() {
  const router = useRouter();

  const cart = useStorefrontStore((s) => s.cart);
  const currency = useStorefrontStore((s) => s.currency);
  const customerUser = useStorefrontStore((s) => s.customerUser);
  const updateCartQty = useStorefrontStore((s) => s.updateCartQty);
  const placeOrder = useStorefrontStore((s) => s.placeOrder);
  const showToast = useStorefrontStore((s) => s.showToast);

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("Cash on Delivery");
  const [bankSlipImage, setBankSlipImage] = useState("");

  useEffect(() => {
    if (customerUser) {
      setCustomerName((prev) => prev || customerUser.name);
      setCustomerEmail((prev) => prev || customerUser.email);
      setPhone((prev) => prev || customerUser.phone);
      setShippingAddress((prev) => prev || customerUser.address);
    }
  }, [customerUser]);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const progress = Math.min((subtotal / SHIPPING_THRESHOLD_USD) * 100, 100);
  const remaining = Math.max(SHIPPING_THRESHOLD_USD - subtotal, 0);

  const handleCheckout = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (cart.length === 0) {
      showToast("Please add an item to your bag first");

      return;
    }

    if (paymentMethod === "Online Bank Transfer" && !bankSlipImage) {
      showToast("Please upload your bank transfer slip before placing the order");

      return;
    }

    const newOrder = placeOrder({
      customerName,
      customerEmail,
      phone,
      shippingAddress,
      paymentMethod,
      bankSlipImage,
    });

    if (newOrder) {
      router.push(`/customer/orders?orderId=${encodeURIComponent(newOrder.id)}`);
    }
  };

  return (
    <section className="pt-28 pb-16 sm:pt-36 sm:pb-24 bg-blush-50 min-h-[75vh]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-burgundy/10 pb-6">
          <div>
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.28em] text-blush-400 font-medium">
              Boutique Parcel
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl text-burgundy mt-1">
              Shopping Bag &amp; Checkout
            </h1>
          </div>
          {!customerUser && (
            <Link
              href="/customer/account"
              className="text-xs uppercase tracking-widest text-burgundy/75 hover:text-burgundy underline"
            >
              Sign in for faster checkout
            </Link>
          )}
        </div>

        {/* Free Shipping Meter */}
        <div className="p-4 rounded-2xl bg-blush-100/80 border border-burgundy/10">
          <p className="text-xs text-burgundy font-medium mb-2">
            {subtotal >= SHIPPING_THRESHOLD_USD
              ? "You have unlocked complimentary express shipping!"
              : `Add ${formatRawAmount(
                  remaining,
                  currency
                )} more for complimentary express delivery`}
          </p>
          <div className="w-full h-1.5 bg-burgundy/15 rounded-full overflow-hidden">
            <div
              className="h-full bg-burgundy rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {cart.length === 0 ? (
          <div className="py-16 text-center space-y-4">
            <p className="font-serif italic text-3xl text-burgundy">
              Your shopping bag is empty
            </p>
            <p className="text-xs sm:text-sm text-burgundy/70 max-w-sm mx-auto">
              Discover timeless silhouettes tailored for your everyday elegance.
            </p>
            <Link
              href="/customer/new-arrivals"
              className="inline-block mt-2 px-7 py-3.5 rounded-full bg-burgundy text-blush-100 text-xs uppercase tracking-[0.2em] font-medium"
            >
              Browse Collection
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-4">
              {cart.map((item, idx) => (
                <div
                  key={`${item.id}-${item.size}`}
                  className="flex gap-4 p-4 rounded-2xl bg-blush-100/50 border border-burgundy/10"
                >
                  <Link href={`/customer/products/${item.id}`}>
                    <img
                      src={item.image1}
                      alt={item.name}
                      className="w-24 h-28 object-cover rounded-xl bg-blush-200 shrink-0"
                    />
                  </Link>
                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <Link
                          href={`/customer/products/${item.id}`}
                          className="font-serif text-xl text-burgundy leading-tight hover:italic truncate"
                        >
                          {item.name}
                        </Link>
                        <span className="font-serif text-lg text-burgundy shrink-0">
                          {formatRawAmount(item.price * item.qty, currency)}
                        </span>
                      </div>
                      <p className="text-xs uppercase tracking-widest text-burgundy/60 mt-1">
                        Size: {item.size}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center bg-blush-50 border border-burgundy/15 rounded-full px-2.5 py-1">
                        <button
                          type="button"
                          onClick={() => updateCartQty(idx, -1)}
                          className="px-2 text-xs font-bold text-burgundy"
                        >
                          &minus;
                        </button>
                        <span className="px-2.5 text-xs font-semibold text-burgundy">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(idx, 1)}
                          className="px-2 text-xs font-bold text-burgundy"
                        >
                          &plus;
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => updateCartQty(idx, -item.qty)}
                        className="text-xs underline text-burgundy/65 hover:text-burgundy"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <form
              onSubmit={handleCheckout}
              className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-blush-100 border border-burgundy/15 space-y-4"
            >
              <h2 className="font-serif text-2xl text-burgundy">
                Delivery &amp; Order Summary
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Amaya Perera"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-blush-50 border border-burgundy/20 text-sm text-burgundy focus:outline-none focus:border-burgundy"
                  />
                </div>
                <div>
                  <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1">
                    Email (For Tracking)
                  </label>
                  <input
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-blush-50 border border-burgundy/20 text-sm text-burgundy focus:outline-none focus:border-burgundy"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+94 77 482 1903"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-blush-50 border border-burgundy/20 text-sm text-burgundy focus:outline-none focus:border-burgundy"
                />
              </div>

              <div>
                <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1">
                  Delivery Address
                </label>
                <textarea
                  rows={2}
                  required
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  placeholder="42 Ward Place, Cinnamon Gardens, Colombo 07"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-blush-50 border border-burgundy/20 text-sm text-burgundy focus:outline-none focus:border-burgundy"
                />
              </div>

              <PaymentMethodSelector
                paymentMethod={paymentMethod}
                onPaymentMethodChange={setPaymentMethod}
                bankSlipImage={bankSlipImage}
                onBankSlipChange={setBankSlipImage}
              />

              <div className="pt-2 space-y-2 border-t border-burgundy/10">
                <div className="flex items-center justify-between text-xs text-burgundy/75">
                  <span>Complimentary Gift Packaging</span>
                  <span className="font-medium text-burgundy">Included</span>
                </div>
                <div className="flex items-center justify-between text-xs text-burgundy/75">
                  <span>Express Shipping</span>
                  <span className="font-medium text-burgundy">
                    {subtotal >= SHIPPING_THRESHOLD_USD
                      ? "Complimentary"
                      : "Standard Rate"}
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-burgundy/15 pt-3">
                  <span className="text-xs uppercase tracking-widest text-burgundy/80">
                    Total
                  </span>
                  <span className="font-serif text-3xl text-burgundy">
                    {formatRawAmount(subtotal, currency)}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="btn-liquid-dark w-full py-4 rounded-full text-xs uppercase tracking-[0.22em] font-semibold shadow-lg shadow-burgundy/20"
              >
                Place Boutique Order
              </button>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
