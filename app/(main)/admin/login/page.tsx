"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, Mail, Store } from "lucide-react";

import { useAdminLogin } from "@/hooks/useAdminAuth";
import { getApiErrorMessage } from "@/utils/axios";

export default function AdminLoginPage() {
  const router = useRouter();
  const loginMutation = useAdminLogin();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    if (!email.trim() || !password) {
      setFormError("Please enter your email and password.");
      return;
    }

    try {
      await loginMutation.mutateAsync({
        email: email.trim(),
        password,
        rememberMe,
      });
      router.replace("/admin/dashboard");
    } catch (error) {
      setFormError(getApiErrorMessage(error));
    }
  };

  return (
    <div className="oleevia-storefront flex min-h-screen w-full items-center justify-center bg-blush-50 px-4 py-12 text-burgundy">
      <div className="w-full max-w-md rounded-2xl border border-burgundy/15 bg-white/90 p-8 shadow-xl backdrop-blur-sm">
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2">
            <span className="font-serif text-3xl tracking-tight text-burgundy">
              Oleeviya
            </span>
            <span className="rounded-full bg-burgundy px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-blush-100">
              Admin
            </span>
          </div>
          <p className="mt-2 text-sm text-burgundy/70">
            Sign in to manage catalog, orders, and storefront settings.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          {formError ? (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {formError}
            </div>
          ) : null}

          <div className="space-y-1.5">
            <label
              htmlFor="admin-email"
              className="block text-xs font-semibold uppercase tracking-wider text-burgundy/80"
            >
              Email
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-burgundy/45" />
              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@oleeviya.com"
                required
                className="w-full rounded-xl border border-burgundy/20 bg-blush-50/40 py-2.5 pl-10 pr-4 text-sm text-burgundy placeholder:text-burgundy/40 focus:border-burgundy focus:outline-none focus:ring-2 focus:ring-burgundy/15"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="admin-password"
              className="block text-xs font-semibold uppercase tracking-wider text-burgundy/80"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-burgundy/45" />
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full rounded-xl border border-burgundy/20 bg-blush-50/40 py-2.5 pl-10 pr-4 text-sm text-burgundy placeholder:text-burgundy/40 focus:border-burgundy focus:outline-none focus:ring-2 focus:ring-burgundy/15"
              />
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-2.5 text-sm text-burgundy/80">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 rounded border-burgundy/30 accent-burgundy"
            />
            <span>Remember me</span>
          </label>

          <button
            type="submit"
            disabled={loginMutation.isPending}
            className="w-full rounded-xl bg-burgundy px-4 py-3 text-sm font-medium text-blush-100 shadow-sm transition hover:bg-burgundy/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loginMutation.isPending ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <div className="mt-6 border-t border-burgundy/10 pt-5 text-center">
          <Link
            href="/customer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-burgundy/70 transition hover:text-burgundy"
          >
            <Store className="h-3.5 w-3.5" />
            <span>Back to Customer Storefront</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
