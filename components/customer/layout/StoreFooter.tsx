"use client";

import React, { useState } from "react";

import Link from "next/link";

import { BrandLogo } from "@/components/shared/BrandLogo";
import { SparkleIcon } from "@/components/shared/SparkleIcon";

export function StoreFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setEmail("");
    setSubscribed(true);
  };

  return (
    <footer className="relative bg-burgundy text-blush-100 pt-16 sm:pt-20 pb-10 sm:pb-12 overflow-hidden">
      <SparkleIcon className="pointer-events-none absolute top-10 right-8 sm:top-14 sm:right-16 w-5 h-5 sm:w-6 sm:h-6 text-blush-400/50 animate-twinkle" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 sm:pb-16 border-b border-blush-100/15">
          <div className="lg:col-span-5 space-y-4 sm:space-y-5">
            <Link href="/customer" className="inline-block">
              <BrandLogo variant="footer" />
            </Link>
            <p className="font-serif italic text-xl text-blush-200">
              Find your everyday elegance
            </p>
            <p className="text-xs text-blush-100/70 max-w-sm leading-relaxed">
              Elevated womenswear designed with timeless grace, delicate
              silhouettes, and enduring comfort.
            </p>
          </div>

          <div className="lg:col-span-3 space-y-3.5 sm:space-y-4">
            <h4 className="text-xs uppercase tracking-[0.24em] text-blush-400 font-semibold">
              Boutique
            </h4>
            <ul className="space-y-2.5 text-sm text-blush-100/80 font-light">
              <li>
                <Link
                  href="/customer/new-arrivals"
                  className="hover:text-white transition"
                >
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link
                  href="/customer/collections"
                  className="hover:text-white transition"
                >
                  Curated Collections
                </Link>
              </li>
              <li>
                <Link
                  href="/customer/lookbook"
                  className="hover:text-white transition"
                >
                  Seasonal Lookbook
                </Link>
              </li>
              <li>
                <Link
                  href="/customer/our-story"
                  className="hover:text-white transition"
                >
                  Our Craftsmanship
                </Link>
              </li>
              <li>
                <Link
                  href="/customer/wishlist"
                  className="hover:text-white transition"
                >
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link
                  href="/customer/orders"
                  className="hover:text-white transition"
                >
                  Track My Order
                </Link>
              </li>
              <li>
                <Link
                  href="/customer/account"
                  className="hover:text-white transition"
                >
                  Customer Account
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs uppercase tracking-[0.24em] text-blush-400 font-semibold">
              Join the Inner Circle
            </h4>
            <p className="text-xs text-blush-100/75 leading-relaxed">
              Receive early access to private capsule drops, styling notes, and
              10% off your first order.
            </p>
            <form
              onSubmit={handleSubmit}
              className="flex items-center border-b border-blush-100/40 focus-within:border-blush-100 pb-2 transition"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full bg-transparent text-sm text-blush-100 placeholder-blush-100/45 focus:outline-none"
              />
              <button
                type="submit"
                className="text-xs uppercase tracking-[0.2em] text-blush-200 hover:text-white font-medium pl-3"
              >
                Join
              </button>
            </form>
            {subscribed && (
              <p className="text-xs text-blush-200 italic">
                Welcome to Oleeviya. Check your inbox for your private welcome
                privilege.
              </p>
            )}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-blush-100/60 gap-4">
          <p>&copy; 2026 Oleeviya Clothing. All rights reserved.</p>
          <div className="flex items-center space-x-6">
            <a href="#" className="hover:text-blush-100 transition">
              Instagram
            </a>
            <a href="#" className="hover:text-blush-100 transition">
              Pinterest
            </a>
            <a href="#" className="hover:text-blush-100 transition">
              TikTok
            </a>
          </div>
        </div>
      </div>

      <div className="pointer-events-none select-none text-center overflow-hidden -mb-6 sm:-mb-10 mt-6">
        <span className="font-serif text-[22vw] leading-none text-blush-100/[0.04] tracking-tight">
          Oleeviya
        </span>
      </div>
    </footer>
  );
}
