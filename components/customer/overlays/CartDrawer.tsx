"use client";

import React from "react";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { SparkleIcon } from "@/components/shared/SparkleIcon";
import { SHIPPING_THRESHOLD_USD } from "@/data/products";
import {
  formatRawAmount,
  useStorefrontStore,
} from "@/store/storefrontStore";

export function CartDrawer() {
  const router = useRouter();

  const isCartOpen = useStorefrontStore((s) => s.isCartOpen);
  const closeCart = useStorefrontStore((s) => s.closeCart);
  const cart = useStorefrontStore((s) => s.cart);
  const currency = useStorefrontStore((s) => s.currency);
  const updateCartQty = useStorefrontStore((s) => s.updateCartQty);
  const showToast = useStorefrontStore((s) => s.showToast);

  if (!isCartOpen) return null;

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const progress = Math.min((subtotal / SHIPPING_THRESHOLD_USD) * 100, 100);
  const remaining = Math.max(SHIPPING_THRESHOLD_USD - subtotal, 0);

  const handleCheckout = () => {
    if (cart.length === 0) {
      showToast("Please add an item to your bag first");

      return;
    }

    closeCart();
    router.push("/customer/bag");
  };

  return (
    <div className="fixed inset-0 z-50">
      <div
        onClick={closeCart}
        className="absolute inset-0 bg-burgundy/40 backdrop-blur-sm transition-opacity"
      />
      <div className="absolute inset-y-0 right-0 w-full sm:max-w-md bg-blush-50 shadow-2xl flex flex-col justify-between">
        {/* Header */}
        <div className="p-5 sm:p-6 bg-blush-100/70 border-b border-burgundy/10">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-serif text-2xl text-burgundy">
                Your Shopping Bag
              </h3>
              <p className="text-xs text-burgundy/65 mt-0.5">
                {totalItems} {totalItems === 1 ? "item" : "items"} selected
              </p>
            </div>
            <button
              onClick={closeCart}
              aria-label="Close Bag"
              className="p-2 rounded-full hover:bg-burgundy/10 text-burgundy transition"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="mt-4">
            <p className="text-[11px] text-burgundy/80 mb-1.5">
              {subtotal >= SHIPPING_THRESHOLD_USD
                ? "You have unlocked complimentary express shipping!"
                : `Add ${formatRawAmount(
                    remaining,
                    currency
                  )} more for complimentary express shipping`}
            </p>
            <div className="w-full h-1.5 bg-burgundy/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-burgundy rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4 sm:space-y-5">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <SparkleIcon className="w-10 h-10 text-blush-400 mb-3" />
              <p className="font-serif italic text-2xl text-burgundy">
                Your bag is currently empty
              </p>
              <p className="text-xs text-burgundy/65 mt-1.5 max-w-xs">
                Explore our latest silhouettes to find your everyday elegance.
              </p>
              <button
                onClick={() => {
                  closeCart();
                  router.push("/customer/new-arrivals");
                }}
                className="mt-5 px-6 py-2.5 rounded-full bg-burgundy text-blush-100 text-[11px] uppercase tracking-widest font-medium"
              >
                Browse Collection
              </button>
            </div>
          ) : (
            cart.map((item, idx) => (
              <div
                key={`${item.id}-${item.size}`}
                className="flex gap-3.5 sm:gap-4 pb-4 sm:pb-5 border-b border-burgundy/10"
              >
                <Link
                  href={`/customer/products/${item.id}`}
                  onClick={closeCart}
                  className="shrink-0"
                >
                  <img
                    src={item.image1}
                    alt={item.name}
                    className="w-20 h-24 object-cover rounded-xl bg-blush-200"
                  />
                </Link>
                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex justify-between items-start gap-2">
                      <Link
                        href={`/customer/products/${item.id}`}
                        onClick={closeCart}
                        className="font-serif text-lg text-burgundy leading-tight truncate hover:italic"
                      >
                        {item.name}
                      </Link>
                      <span className="font-serif text-base text-burgundy shrink-0">
                        {formatRawAmount(item.price * item.qty, currency)}
                      </span>
                    </div>
                    <p className="text-[11px] uppercase tracking-widest text-burgundy/60 mt-0.5">
                      Size: {item.size}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div className="inline-flex items-center border border-burgundy/20 rounded-full px-2 py-0.5">
                      <button
                        onClick={() => updateCartQty(idx, -1)}
                        className="px-2 text-xs text-burgundy hover:opacity-70"
                        aria-label="Decrease quantity"
                      >
                        &minus;
                      </button>
                      <span className="px-2 text-xs font-medium text-burgundy">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => updateCartQty(idx, 1)}
                        className="px-2 text-xs text-burgundy hover:opacity-70"
                        aria-label="Increase quantity"
                      >
                        &plus;
                      </button>
                    </div>
                    <button
                      onClick={() => updateCartQty(idx, -item.qty)}
                      className="text-[11px] underline text-burgundy/60 hover:text-burgundy"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-5 sm:p-6 bg-blush-100/60 border-t border-burgundy/10 space-y-3">
          <div className="flex items-center justify-between text-xs text-burgundy/75">
            <span>Complimentary Gift Packaging</span>
            <span className="font-medium text-burgundy">Included</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="uppercase tracking-widest text-xs text-burgundy/75">
              Subtotal
            </span>
            <span className="font-serif text-2xl text-burgundy">
              {formatRawAmount(subtotal, currency)}
            </span>
          </div>
          <button
            onClick={handleCheckout}
            className="btn-liquid-dark w-full py-3.5 sm:py-4 rounded-full text-xs uppercase tracking-[0.22em] font-medium shadow-md active:scale-[0.98] transition"
          >
            Proceed to Checkout
          </button>
          <Link
            href="/customer/bag"
            onClick={closeCart}
            className="block text-center text-[11px] uppercase tracking-[0.2em] text-burgundy/75 hover:text-burgundy underline pt-1"
          >
            Open Full Bag Page
          </Link>
        </div>
      </div>
    </div>
  );
}
