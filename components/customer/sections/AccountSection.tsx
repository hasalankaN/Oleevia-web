"use client";

import React, { useState } from "react";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { SparkleIcon } from "@/components/shared/SparkleIcon";
import { useStorefrontStore } from "@/store/storefrontStore";

export function AccountSection() {
  const router = useRouter();

  const customerUser = useStorefrontStore((s) => s.customerUser);
  const orders = useStorefrontStore((s) => s.orders);
  const loginCustomer = useStorefrontStore((s) => s.loginCustomer);
  const registerCustomer = useStorefrontStore((s) => s.registerCustomer);
  const logoutCustomer = useStorefrontStore((s) => s.logoutCustomer);

  const [mode, setMode] = useState<"signin" | "register">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const userOrders = customerUser
    ? orders.filter(
        (o) =>
          o.customerEmail.toLowerCase() === customerUser.email.toLowerCase()
      )
    : [];

  const handleSignIn = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    loginCustomer(email, name);
    router.push("/customer/orders");
  };

  const handleRegister = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    registerCustomer({ name, email, phone, address });
    router.push("/customer/orders");
  };

  const handleDemoSignIn = () => {
    loginCustomer("amaya@oleeviya.com", "Amaya Perera");
    router.push("/customer/orders");
  };

  if (customerUser) {
    return (
      <section className="pt-28 pb-16 sm:pt-36 sm:pb-24 bg-blush-50 min-h-[75vh]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-burgundy/10 pb-6">
            <div>
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.28em] text-blush-400 font-medium">
                Boutique Member
              </span>
              <h1 className="font-serif text-3xl sm:text-5xl text-burgundy mt-1">
                Welcome, {customerUser.name}
              </h1>
            </div>

            <button
              onClick={logoutCustomer}
              className="self-start sm:self-auto px-5 py-2.5 rounded-full border border-burgundy/25 text-xs uppercase tracking-[0.18em] text-burgundy hover:bg-burgundy hover:text-blush-100 transition"
            >
              Sign Out
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 sm:p-7 rounded-3xl bg-blush-100/70 border border-burgundy/10 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl text-burgundy">
                  Profile Details
                </h2>
                <SparkleIcon className="w-4 h-4 text-blush-400" />
              </div>
              <div className="space-y-2.5 text-sm text-burgundy/80">
                <p>
                  <span className="text-xs uppercase tracking-wider text-burgundy/55 block">
                    Full Name
                  </span>
                  {customerUser.name}
                </p>
                <p>
                  <span className="text-xs uppercase tracking-wider text-burgundy/55 block">
                    Email
                  </span>
                  {customerUser.email}
                </p>
                {customerUser.phone && (
                  <p>
                    <span className="text-xs uppercase tracking-wider text-burgundy/55 block">
                      Phone
                    </span>
                    {customerUser.phone}
                  </p>
                )}
                {customerUser.address && (
                  <p>
                    <span className="text-xs uppercase tracking-wider text-burgundy/55 block">
                      Default Delivery Address
                    </span>
                    {customerUser.address}
                  </p>
                )}
              </div>
            </div>

            <div className="p-6 sm:p-7 rounded-3xl bg-blush-100 border border-burgundy/15 flex flex-col justify-between space-y-6">
              <div className="space-y-2">
                <span className="text-[10px] uppercase tracking-[0.25em] text-blush-400 font-semibold">
                  Order Tracking
                </span>
                <h2 className="font-serif text-3xl text-burgundy">
                  {userOrders.length}{" "}
                  {userOrders.length === 1 ? "Order" : "Orders"} Placed
                </h2>
                <p className="text-xs sm:text-sm text-burgundy/75 font-light">
                  Track real-time atelier tailoring, packaging, and delivery
                  updates for all your Oleeviya parcels.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/customer/orders"
                  className="btn-liquid-dark flex-1 py-3.5 rounded-full text-center text-xs uppercase tracking-[0.2em] font-medium"
                >
                  Track My Orders
                </Link>
                <Link
                  href="/customer/new-arrivals"
                  className="btn-liquid px-6 py-3.5 rounded-full border border-burgundy/30 text-center text-xs uppercase tracking-[0.2em] font-medium text-burgundy"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="pt-28 pb-16 sm:pt-36 sm:pb-24 bg-blush-50 min-h-[75vh]">
      <div className="max-w-lg mx-auto px-4 sm:px-6 space-y-6">
        <div className="text-center space-y-2">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.28em] text-blush-400 font-medium">
            Optional Member Access
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-burgundy">
            Oleeviya Account
          </h1>
          <p className="text-xs sm:text-sm text-burgundy/75 font-light">
            Sign in to view all your orders in one place, or{" "}
            <Link
              href="/customer/orders"
              className="underline font-medium text-burgundy"
            >
              track any order by ID as a guest
            </Link>
            .
          </p>
        </div>

        {/* Mode Switch */}
        <div className="grid grid-cols-2 p-1 rounded-full bg-blush-100 border border-burgundy/10">
          <button
            type="button"
            onClick={() => setMode("signin")}
            className={`py-2.5 rounded-full text-xs uppercase tracking-[0.18em] font-medium transition ${
              mode === "signin"
                ? "bg-burgundy text-blush-100 shadow-sm"
                : "text-burgundy/75 hover:text-burgundy"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setMode("register")}
            className={`py-2.5 rounded-full text-xs uppercase tracking-[0.18em] font-medium transition ${
              mode === "register"
                ? "bg-burgundy text-blush-100 shadow-sm"
                : "text-burgundy/75 hover:text-burgundy"
            }`}
          >
            Create Account
          </button>
        </div>

        {mode === "signin" ? (
          <form
            onSubmit={handleSignIn}
            className="p-6 sm:p-8 rounded-3xl bg-blush-100/70 border border-burgundy/15 space-y-4"
          >
            <div>
              <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl bg-blush-50 border border-burgundy/20 text-sm text-burgundy placeholder-burgundy/40 focus:outline-none focus:border-burgundy"
              />
            </div>

            <div>
              <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1.5">
                Your Name (Optional)
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Amaya Perera"
                className="w-full px-4 py-3 rounded-xl bg-blush-50 border border-burgundy/20 text-sm text-burgundy placeholder-burgundy/40 focus:outline-none focus:border-burgundy"
              />
            </div>

            <button
              type="submit"
              className="btn-liquid-dark w-full py-3.5 rounded-full text-xs uppercase tracking-[0.22em] font-medium mt-2"
            >
              Sign In &amp; View Orders
            </button>

            <div className="pt-3 border-t border-burgundy/10 text-center space-y-2.5">
              <p className="text-[11px] text-burgundy/65">
                Want to preview order tracking right away?
              </p>
              <button
                type="button"
                onClick={handleDemoSignIn}
                className="w-full py-2.5 rounded-full border border-burgundy/30 text-[11px] uppercase tracking-[0.18em] font-medium text-burgundy hover:bg-blush-50 transition"
              >
                Demo Sign In (amaya@oleeviya.com)
              </button>
            </div>
          </form>
        ) : (
          <form
            onSubmit={handleRegister}
            className="p-6 sm:p-8 rounded-3xl bg-blush-100/70 border border-burgundy/15 space-y-4"
          >
            <div>
              <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Amaya Perera"
                className="w-full px-4 py-3 rounded-xl bg-blush-50 border border-burgundy/20 text-sm text-burgundy placeholder-burgundy/40 focus:outline-none focus:border-burgundy"
              />
            </div>
            <div>
              <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl bg-blush-50 border border-burgundy/20 text-sm text-burgundy placeholder-burgundy/40 focus:outline-none focus:border-burgundy"
              />
            </div>
            <div>
              <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1.5">
                Phone Number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+94 77 000 0000"
                className="w-full px-4 py-3 rounded-xl bg-blush-50 border border-burgundy/20 text-sm text-burgundy placeholder-burgundy/40 focus:outline-none focus:border-burgundy"
              />
            </div>
            <div>
              <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1.5">
                Delivery Address
              </label>
              <textarea
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="42 Ward Place, Colombo 07"
                className="w-full px-4 py-3 rounded-xl bg-blush-50 border border-burgundy/20 text-sm text-burgundy placeholder-burgundy/40 focus:outline-none focus:border-burgundy"
              />
            </div>
            <button
              type="submit"
              className="btn-liquid-dark w-full py-3.5 rounded-full text-xs uppercase tracking-[0.22em] font-medium mt-2"
            >
              Create Account
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
