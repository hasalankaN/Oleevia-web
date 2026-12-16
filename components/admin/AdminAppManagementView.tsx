"use client";

import React from "react";

import Link from "next/link";

import { Snowflake, Sparkles, Store } from "lucide-react";

import { useStorefrontStore } from "@/store/storefrontStore";
import type { SnowIntensity } from "@/types/product";

const INTENSITY_OPTIONS: {
  value: SnowIntensity;
  label: string;
  desc: string;
}[] = [
  { value: "gentle", label: "Gentle Flurries", desc: "Soft & minimal drift" },
  { value: "festive", label: "Festive Snowfall", desc: "Balanced luxury snow" },
  { value: "blizzard", label: "Winter Wonderland", desc: "Rich snowfall glow" },
];

export function AdminAppManagementView() {
  const appSettings = useStorefrontStore((s) => s.appSettings);
  const currency = useStorefrontStore((s) => s.currency);
  const updateAppSettings = useStorefrontStore((s) => s.updateAppSettings);
  const toggleCurrency = useStorefrontStore((s) => s.toggleCurrency);
  const showToast = useStorefrontStore((s) => s.showToast);

  const handleToggleChristmas = () => {
    const next = !appSettings.christmasThemeEnabled;
    updateAppSettings({ christmasThemeEnabled: next });
    showToast(
      next
        ? "Christmas Snowfall Theme turned ON"
        : "Christmas Snowfall Theme turned OFF"
    );
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.26em] text-blush-400 font-semibold">
            Storefront Experience
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-burgundy mt-1">
            App Management &amp; Seasonal Themes
          </h1>
          <p className="text-xs sm:text-sm text-burgundy/70 mt-1">
            Control seasonal visual effects, festive banners, and storefront
            display preferences in real time.
          </p>
        </div>

        <Link
          href="/customer"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-blush-100 border border-burgundy/15 text-xs uppercase tracking-[0.18em] font-medium text-burgundy hover:bg-burgundy hover:text-blush-100 transition shrink-0"
        >
          <Store className="w-4 h-4" />
          <span>Preview Storefront</span>
        </Link>
      </div>

      {/* Christmas Season Snowfall Theme Card */}
      <div className="rounded-3xl overflow-hidden border border-burgundy/15 bg-blush-100/60 shadow-sm">
        {/* Festive Preview Banner */}
        <div className="relative p-6 sm:p-8 bg-gradient-to-br from-burgundy via-burgundy-dark to-[#2A070C] text-blush-100 overflow-hidden">
          <div className="pointer-events-none absolute -top-12 -right-12 w-48 h-48 rounded-full bg-[#E6C88A]/10 blur-xl" />
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blush-100/15 border border-[#E6C88A]/30 text-[10px] uppercase tracking-[0.24em] text-[#E6C88A]">
                <Snowflake className="w-3.5 h-3.5" />
                <span>Christmas Season Edition</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl text-blush-50">
                Luxury Snowfall Theme
              </h2>
              <p className="text-xs sm:text-sm text-blush-100/80 font-light leading-relaxed">
                Adds falling pearl-white &amp; champagne-gold snowflakes across
                the customer storefront along with an optional festive holiday
                ribbon banner.
              </p>
            </div>

            {/* Tactile ON / OFF Switch */}
            <div className="flex items-center gap-4 shrink-0">
              <span className="text-xs uppercase tracking-widest font-semibold text-blush-200">
                {appSettings.christmasThemeEnabled ? "ON" : "OFF"}
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={appSettings.christmasThemeEnabled}
                aria-label="Toggle Christmas Snowfall Theme"
                onClick={handleToggleChristmas}
                className={`relative inline-flex h-9 w-16 items-center rounded-full transition-colors duration-300 ${
                  appSettings.christmasThemeEnabled
                    ? "bg-[#E6C88A]"
                    : "bg-blush-100/25"
                }`}
              >
                <span
                  className={`inline-block h-7 w-7 transform rounded-full bg-burgundy shadow-md transition-transform duration-300 ${
                    appSettings.christmasThemeEnabled
                      ? "translate-x-8"
                      : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Settings Controls */}
        <div className="p-6 sm:p-8 space-y-6 bg-blush-50/80">
          {/* Snowfall Intensity */}
          <div className="space-y-3">
            <label className="text-xs uppercase tracking-[0.2em] text-burgundy/75 font-semibold block">
              Snowfall Intensity
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {INTENSITY_OPTIONS.map((opt) => {
                const isSelected = appSettings.snowIntensity === opt.value;

                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      updateAppSettings({ snowIntensity: opt.value });
                      showToast(`Snowfall intensity set to ${opt.label}`);
                    }}
                    className={`text-left p-4 rounded-2xl border transition ${
                      isSelected
                        ? "bg-burgundy text-blush-100 border-burgundy shadow-sm"
                        : "bg-blush-100/60 text-burgundy border-burgundy/15 hover:border-burgundy/40"
                    }`}
                  >
                    <p className="font-serif text-lg">{opt.label}</p>
                    <p
                      className={`text-xs mt-0.5 ${
                        isSelected ? "text-blush-200/80" : "text-burgundy/65"
                      }`}
                    >
                      {opt.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Holiday Banner Controls */}
          <div className="pt-4 border-t border-burgundy/10 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-burgundy">
                  Holiday Announcement Ribbon
                </p>
                <p className="text-xs text-burgundy/65">
                  Displays a festive top bar above the storefront navbar when
                  Christmas theme is ON.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={appSettings.showHolidayBanner}
                onClick={() =>
                  updateAppSettings({
                    showHolidayBanner: !appSettings.showHolidayBanner,
                  })
                }
                className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${
                  appSettings.showHolidayBanner
                    ? "bg-burgundy"
                    : "bg-burgundy/20"
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-blush-50 transition-transform ${
                    appSettings.showHolidayBanner
                      ? "translate-x-6"
                      : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            <div>
              <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1.5">
                Holiday Banner Message
              </label>
              <input
                type="text"
                value={appSettings.holidayBannerText}
                onChange={(e) =>
                  updateAppSettings({ holidayBannerText: e.target.value })
                }
                className="w-full px-4 py-2.5 rounded-xl bg-blush-100/60 border border-burgundy/20 text-sm text-burgundy focus:outline-none focus:border-burgundy"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Storefront General Preferences */}
      <div className="p-6 sm:p-7 rounded-3xl bg-blush-100/50 border border-burgundy/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-blush-50 flex items-center justify-center text-burgundy shrink-0">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-serif text-xl text-burgundy">
              Default Storefront Currency
            </h3>
            <p className="text-xs text-burgundy/70">
              Switch between USD ($) and Sri Lankan Rupees (LKR).
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={toggleCurrency}
          className="px-5 py-2.5 rounded-full bg-burgundy text-blush-100 text-xs uppercase tracking-[0.18em] font-medium hover:bg-burgundy-dark transition shrink-0"
        >
          Current: {currency === "USD" ? "USD ($)" : "LKR (Rs)"}
        </button>
      </div>
    </div>
  );
}
