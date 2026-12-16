"use client";

import React, { useEffect } from "react";

import { useStorefrontStore } from "@/store/storefrontStore";
import { SparkleIcon } from "./SparkleIcon";

export function StoreToast() {
  const toastMessage = useStorefrontStore((s) => s.toastMessage);
  const toastKey = useStorefrontStore((s) => s.toastKey);
  const hideToast = useStorefrontStore((s) => s.hideToast);

  useEffect(() => {
    if (!toastMessage) return;

    const timer = setTimeout(() => {
      hideToast();
    }, 3000);

    return () => clearTimeout(timer);
  }, [toastKey, toastMessage, hideToast]);

  const isVisible = Boolean(toastMessage);

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed top-16 inset-x-4 md:top-auto md:inset-x-auto md:bottom-6 md:right-6 z-50 flex items-center gap-2.5 md:gap-3 bg-burgundy text-blush-100 px-4 py-3 md:px-5 md:py-3.5 rounded-2xl shadow-xl border border-blush-400/30 pointer-events-none transition-all duration-500 ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "-translate-y-28 md:translate-y-24 opacity-0"
      }`}
    >
      <SparkleIcon className="w-4 h-4 text-blush-400 shrink-0" />
      <span className="text-xs font-medium md:font-normal tracking-wide">
        {toastMessage ?? ""}
      </span>
    </div>
  );
}
