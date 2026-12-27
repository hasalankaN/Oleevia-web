"use client";

import React, { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";

import { canAdminWrite, useAdminMe } from "@/hooks/useAdminAuth";
import {
  useAdminBankAccounts,
  useAdminSettings,
  useCreateBankAccount,
  useDeleteBankAccount,
  useUpdateAdminSettings,
  useUpdateBankAccount,
} from "@/hooks/useAdminManagement";
import { AdminErrorInline } from "@/components/admin/AdminErrorInline";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { useStorefrontStore } from "@/store/storefrontStore";
import { getApiErrorMessage } from "@/utils/axios";
import type {
  BankAccount,
  CurrencyCode,
  HeroSlide,
  PaymentMethod,
  SnowIntensity,
} from "@/types/api";

const ALL_PAYMENT_METHODS: PaymentMethod[] = [
  "Cash on Delivery",
  "Online Bank Transfer",
  "Card",
];

export function AdminAppManagementView() {
  const { data: adminUser } = useAdminMe();
  const canWrite = canAdminWrite(adminUser);
  const showToast = useStorefrontStore((s) => s.showToast);

  const settingsQuery = useAdminSettings();
  const updateSettingsMutation = useUpdateAdminSettings();
  const bankQuery = useAdminBankAccounts();
  const createBankMutation = useCreateBankAccount();
  const updateBankMutation = useUpdateBankAccount();
  const deleteBankMutation = useDeleteBankAccount();

  const [christmasThemeEnabled, setChristmasThemeEnabled] = useState(false);
  const [snowIntensity, setSnowIntensity] = useState<SnowIntensity>("gentle");
  const [showHolidayBanner, setShowHolidayBanner] = useState(false);
  const [holidayBannerText, setHolidayBannerText] = useState("");
  const [enabledPaymentMethods, setEnabledPaymentMethods] = useState<
    PaymentMethod[]
  >(["Cash on Delivery"]);
  const [defaultCurrency, setDefaultCurrency] = useState<CurrencyCode>("LKR");
  const [exchangeRateLKR, setExchangeRateLKR] = useState(300);
  const [shippingThresholdUSD, setShippingThresholdUSD] = useState(100);
  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>([]);
  const [uploadingCount, setUploadingCount] = useState(0);
  const [settingsError, setSettingsError] = useState<unknown>(null);

  const [bankName, setBankName] = useState("");
  const [branch, setBranch] = useState("");
  const [accountName, setAccountName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [notes, setNotes] = useState("");
  const [bankError, setBankError] = useState<unknown>(null);

  useEffect(() => {
    const s = settingsQuery.data;
    if (!s) return;
    setChristmasThemeEnabled(Boolean(s.christmasThemeEnabled));
    setSnowIntensity(s.snowIntensity ?? "gentle");
    setShowHolidayBanner(Boolean(s.showHolidayBanner));
    setHolidayBannerText(s.holidayBannerText ?? "");
    setEnabledPaymentMethods(
      Array.isArray(s.enabledPaymentMethods) && s.enabledPaymentMethods.length > 0
        ? s.enabledPaymentMethods
        : ["Cash on Delivery"]
    );
    setDefaultCurrency(s.defaultCurrency ?? "LKR");
    setExchangeRateLKR(s.exchangeRateLKR ?? 300);
    setShippingThresholdUSD(s.shippingThresholdUSD ?? 100);
    setHeroSlides(
      Array.isArray(s.heroSlides)
        ? [...s.heroSlides].sort((a, b) => a.order - b.order)
        : []
    );
  }, [settingsQuery.data]);

  const togglePaymentMethod = (method: PaymentMethod) => {
    setEnabledPaymentMethods((prev) => {
      if (prev.includes(method)) {
        if (prev.length === 1) {
          showToast("At least one payment method must remain enabled.");
          return prev;
        }
        return prev.filter((m) => m !== method);
      }
      return [...prev, method];
    });
  };

  const handleAddSlide = () => {
    if (!canWrite || heroSlides.length >= 10) return;
    const newSlide: HeroSlide = {
      id: `slide-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      image: "",
      alt: "",
      link: "",
      active: true,
      order: heroSlides.length,
    };
    setHeroSlides((prev) => [...prev, newSlide]);
  };

  const handleUpdateSlide = (id: string, patch: Partial<HeroSlide>) => {
    setHeroSlides((prev) =>
      prev.map((slide) => (slide.id === id ? { ...slide, ...patch } : slide))
    );
  };

  const handleMoveSlide = (index: number, direction: -1 | 1) => {
    if (!canWrite) return;
    const target = index + direction;
    if (target < 0 || target >= heroSlides.length) return;
    setHeroSlides((prev) => {
      const next = [...prev];
      const temp = next[index];
      next[index] = next[target];
      next[target] = temp;
      return next.map((slide, idx) => ({ ...slide, order: idx }));
    });
  };

  const handleDeleteSlide = (id: string) => {
    if (!canWrite) return;
    setHeroSlides((prev) =>
      prev
        .filter((slide) => slide.id !== id)
        .map((slide, idx) => ({ ...slide, order: idx }))
    );
  };

  const handleUploadingChange = (uploading: boolean) => {
    setUploadingCount((count) => Math.max(0, count + (uploading ? 1 : -1)));
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canWrite || uploadingCount > 0) return;
    setSettingsError(null);

    const normalizedSlides: HeroSlide[] = heroSlides.map((slide, idx) => ({
      id: slide.id,
      image: slide.image.trim(),
      alt: slide.alt.trim(),
      link: slide.link?.trim() ? slide.link.trim() : undefined,
      active: slide.active,
      order: idx,
    }));

    try {
      await updateSettingsMutation.mutateAsync({
        christmasThemeEnabled,
        snowIntensity,
        showHolidayBanner,
        holidayBannerText: holidayBannerText.trim(),
        enabledPaymentMethods,
        defaultCurrency,
        exchangeRateLKR: Math.max(1, Math.floor(exchangeRateLKR)),
        shippingThresholdUSD: Math.max(0, Number(shippingThresholdUSD.toFixed(2))),
        heroSlides: normalizedSlides,
      });
      showToast("Storefront settings saved.");
    } catch (err) {
      setSettingsError(err);
      showToast(getApiErrorMessage(err));
    }
  };

  const handleCreateBank = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canWrite) return;
    setBankError(null);

    try {
      await createBankMutation.mutateAsync({
        bankName: bankName.trim(),
        branch: branch.trim(),
        accountName: accountName.trim(),
        accountNumber: accountNumber.trim(),
        notes: notes.trim() || undefined,
        active: true,
      });
      setBankName("");
      setBranch("");
      setAccountName("");
      setAccountNumber("");
      setNotes("");
      showToast("Bank account added.");
    } catch (err) {
      setBankError(err);
      showToast(getApiErrorMessage(err));
    }
  };

  const handleToggleBankActive = async (acc: BankAccount) => {
    if (!canWrite) return;
    try {
      await updateBankMutation.mutateAsync({
        id: acc.id,
        payload: { active: !acc.active },
      });
      showToast(`Bank account ${!acc.active ? "activated" : "deactivated"}.`);
    } catch (err) {
      showToast(getApiErrorMessage(err));
    }
  };

  const handleDeleteBank = async (acc: BankAccount) => {
    if (!canWrite) return;
    const ok = window.confirm(`Delete bank account "${acc.bankName}"?`);
    if (!ok) return;

    try {
      await deleteBankMutation.mutateAsync(acc.id);
      showToast("Bank account deleted.");
    } catch (err) {
      showToast(getApiErrorMessage(err));
    }
  };

  const bankAccounts = bankQuery.data?.items ?? [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl text-burgundy">App Management</h1>
        <p className="mt-1 text-sm text-burgundy/70">
          Configure theme settings, currency, payment methods, hero slides, and
          bank accounts.
        </p>
      </div>

      {/* Storefront Settings Form */}
      <form
        onSubmit={handleSaveSettings}
        className="space-y-5 rounded-2xl border border-burgundy/10 bg-white/85 p-6 shadow-sm"
      >
        <h2 className="font-serif text-xl text-burgundy">
          Storefront Settings
        </h2>
        <AdminErrorInline error={settingsQuery.error || settingsError} />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-burgundy/15 bg-blush-50/40 px-4 py-3 text-xs font-medium">
            <span className="flex items-center gap-2.5">
              <input
                type="checkbox"
                disabled={!canWrite}
                checked={christmasThemeEnabled}
                onChange={(e) => setChristmasThemeEnabled(e.target.checked)}
                className="h-4 w-4 rounded border-burgundy/30 accent-[#59121C]"
              />
              <span>Enable Christmas Theme / Snow</span>
            </span>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${
                christmasThemeEnabled
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-neutral-200 text-neutral-600"
              }`}
            >
              {christmasThemeEnabled ? "ON" : "OFF"}
            </span>
          </label>

          <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-burgundy/15 bg-blush-50/40 px-4 py-3 text-xs font-medium">
            <span className="flex items-center gap-2.5">
              <input
                type="checkbox"
                disabled={!canWrite}
                checked={showHolidayBanner}
                onChange={(e) => setShowHolidayBanner(e.target.checked)}
                className="h-4 w-4 rounded border-burgundy/30 accent-[#59121C]"
              />
              <span>Show Holiday Banner</span>
            </span>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${
                showHolidayBanner
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-neutral-200 text-neutral-600"
              }`}
            >
              {showHolidayBanner ? "ON" : "OFF"}
            </span>
          </label>
        </div>

        <div className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-3">
          <label className="space-y-1">
            <span className="font-medium text-burgundy/80">Snow Intensity</span>
            <select
              disabled={!canWrite}
              value={snowIntensity}
              onChange={(e) =>
                setSnowIntensity(e.target.value as SnowIntensity)
              }
              className="w-full rounded-lg border border-burgundy/20 px-3 py-2"
            >
              <option value="gentle">Gentle</option>
              <option value="festive">Festive</option>
              <option value="blizzard">Blizzard</option>
            </select>
          </label>

          <label className="space-y-1">
            <span className="font-medium text-burgundy/80">
              Default Currency
            </span>
            <select
              disabled={!canWrite}
              value={defaultCurrency}
              onChange={(e) =>
                setDefaultCurrency(e.target.value as CurrencyCode)
              }
              className="w-full rounded-lg border border-burgundy/20 px-3 py-2"
            >
              <option value="LKR">LKR</option>
              <option value="USD">USD</option>
            </select>
          </label>

          <label className="space-y-1">
            <span className="font-medium text-burgundy/80">
              Exchange Rate (1 USD → LKR)
            </span>
            <input
              type="number"
              min="1"
              step="1"
              disabled={!canWrite}
              value={exchangeRateLKR}
              onChange={(e) => setExchangeRateLKR(Number(e.target.value) || 1)}
              className="w-full rounded-lg border border-burgundy/20 px-3 py-2"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-2">
          <label className="space-y-1">
            <span className="font-medium text-burgundy/80">
              Holiday Banner Text
            </span>
            <input
              type="text"
              maxLength={500}
              disabled={!canWrite}
              value={holidayBannerText}
              onChange={(e) => setHolidayBannerText(e.target.value)}
              className="w-full rounded-lg border border-burgundy/20 px-3 py-2"
            />
          </label>

          <label className="space-y-1">
            <span className="font-medium text-burgundy/80">
              Free Shipping Threshold (USD)
            </span>
            <input
              type="number"
              min="0"
              step="0.01"
              disabled={!canWrite}
              value={shippingThresholdUSD}
              onChange={(e) =>
                setShippingThresholdUSD(Number(e.target.value) || 0)
              }
              className="w-full rounded-lg border border-burgundy/20 px-3 py-2"
            />
          </label>
        </div>

        <div className="space-y-2 text-xs">
          <p className="font-medium text-burgundy/80">
            Enabled Payment Methods (at least 1 required)
          </p>
          <div className="flex flex-wrap gap-4">
            {ALL_PAYMENT_METHODS.map((method) => {
              const checked = enabledPaymentMethods.includes(method);
              const isLastChecked =
                checked && enabledPaymentMethods.length === 1;
              return (
                <label
                  key={method}
                  className="flex items-center gap-2 text-xs"
                >
                  <input
                    type="checkbox"
                    disabled={!canWrite || isLastChecked}
                    checked={checked}
                    onChange={() => togglePaymentMethod(method)}
                    className="h-4 w-4 accent-[#59121C] disabled:opacity-50"
                  />
                  <span>{method}</span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Hero Banner Slides */}
        <div className="space-y-3 border-t border-burgundy/10 pt-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-serif text-lg text-burgundy">
                Hero Banner Slides
              </h3>
              <p className="text-[11px] text-burgundy/60">
                Up to 10 slides. Upload images via the uploader; optional links
                must start with &quot;/&quot;.
              </p>
            </div>
            {canWrite ? (
              <button
                type="button"
                disabled={heroSlides.length >= 10}
                onClick={handleAddSlide}
                className="inline-flex items-center gap-1.5 rounded-lg border border-burgundy/20 bg-blush-50 px-3 py-1.5 text-xs font-medium text-burgundy hover:bg-blush-100 disabled:opacity-50"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Slide ({heroSlides.length}/10)
              </button>
            ) : null}
          </div>

          {heroSlides.length === 0 ? (
            <p className="rounded-xl border border-dashed border-burgundy/20 p-4 text-center text-xs text-burgundy/60">
              No custom hero slides configured. The storefront will use the 3
              default slides.
            </p>
          ) : (
            <div className="space-y-3">
              {heroSlides.map((slide, idx) => (
                <div
                  key={slide.id}
                  className="space-y-3 rounded-xl border border-burgundy/15 bg-blush-50/40 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-burgundy">
                      Slide {idx + 1}
                    </span>
                    <div className="flex items-center gap-2">
                      <label className="flex items-center gap-1.5 text-[11px] text-burgundy/80">
                        <input
                          type="checkbox"
                          disabled={!canWrite}
                          checked={slide.active}
                          onChange={(e) =>
                            handleUpdateSlide(slide.id, {
                              active: e.target.checked,
                            })
                          }
                          className="h-3.5 w-3.5 accent-[#59121C]"
                        />
                        <span>Active</span>
                      </label>
                      {canWrite ? (
                        <>
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => handleMoveSlide(idx, -1)}
                            aria-label="Move slide up"
                            className="rounded-md border border-burgundy/15 bg-white p-1 text-burgundy hover:bg-blush-100 disabled:opacity-40"
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === heroSlides.length - 1}
                            onClick={() => handleMoveSlide(idx, 1)}
                            aria-label="Move slide down"
                            className="rounded-md border border-burgundy/15 bg-white p-1 text-burgundy hover:bg-blush-100 disabled:opacity-40"
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteSlide(slide.id)}
                            aria-label="Delete slide"
                            className="rounded-md p-1 text-red-600/80 hover:bg-red-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </>
                      ) : null}
                    </div>
                  </div>

                  <ImageUploader
                    label="Slide Image"
                    value={slide.image}
                    disabled={!canWrite}
                    onUploadingChange={handleUploadingChange}
                    onChange={(url) =>
                      handleUpdateSlide(slide.id, { image: url })
                    }
                  />

                  <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      disabled={!canWrite}
                      value={slide.alt}
                      onChange={(e) =>
                        handleUpdateSlide(slide.id, { alt: e.target.value })
                      }
                      placeholder="Alt text (e.g. Woman in blush silk dress)"
                      className="rounded-lg border border-burgundy/20 bg-white px-3 py-2 disabled:opacity-60"
                    />
                    <input
                      type="text"
                      disabled={!canWrite}
                      value={slide.link ?? ""}
                      onChange={(e) =>
                        handleUpdateSlide(slide.id, { link: e.target.value })
                      }
                      placeholder="Optional link (e.g. /customer/new-arrivals)"
                      className="rounded-lg border border-burgundy/20 bg-white px-3 py-2 disabled:opacity-60"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {canWrite ? (
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={updateSettingsMutation.isPending || uploadingCount > 0}
              className="rounded-xl bg-burgundy px-5 py-2.5 text-xs font-medium text-blush-100 disabled:opacity-50"
            >
              {uploadingCount > 0
                ? "Uploading image..."
                : updateSettingsMutation.isPending
                  ? "Saving..."
                  : "Save Settings"}
            </button>
          </div>
        ) : null}
      </form>

      {/* Bank Accounts */}
      <div className="space-y-4 rounded-2xl border border-burgundy/10 bg-white/85 p-6 shadow-sm">
        <h2 className="font-serif text-xl text-burgundy">Bank Accounts</h2>
        <AdminErrorInline error={bankQuery.error || bankError} />

        <div className="space-y-2">
          {bankAccounts.length === 0 ? (
            <p className="text-xs text-burgundy/60">No bank accounts added.</p>
          ) : (
            bankAccounts.map((acc) => (
              <div
                key={acc.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-burgundy/10 p-3 text-xs"
              >
                <div>
                  <p className="font-semibold text-burgundy">
                    {acc.bankName} — {acc.branch}
                  </p>
                  <p className="text-burgundy/75">
                    {acc.accountName} • {acc.accountNumber}
                  </p>
                  {acc.notes ? (
                    <p className="text-[11px] text-burgundy/55">{acc.notes}</p>
                  ) : null}
                </div>
                {canWrite ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleToggleBankActive(acc)}
                      className={`rounded-full px-3 py-1 text-[10px] font-semibold ${
                        acc.active
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-neutral-200 text-neutral-700"
                      }`}
                    >
                      {acc.active ? "Active" : "Inactive"}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteBank(acc)}
                      className="rounded-lg p-1.5 text-red-600/80 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ) : null}
              </div>
            ))
          )}
        </div>

        {canWrite ? (
          <form
            onSubmit={handleCreateBank}
            className="grid grid-cols-1 gap-3 border-t border-burgundy/10 pt-4 text-xs sm:grid-cols-2"
          >
            <input
              type="text"
              required
              value={bankName}
              onChange={(e) => setBankName(e.target.value)}
              placeholder="Bank Name"
              className="rounded-lg border border-burgundy/20 px-3 py-2"
            />
            <input
              type="text"
              required
              value={branch}
              onChange={(e) => setBranch(e.target.value)}
              placeholder="Branch"
              className="rounded-lg border border-burgundy/20 px-3 py-2"
            />
            <input
              type="text"
              required
              value={accountName}
              onChange={(e) => setAccountName(e.target.value)}
              placeholder="Account Name"
              className="rounded-lg border border-burgundy/20 px-3 py-2"
            />
            <input
              type="text"
              required
              value={accountNumber}
              onChange={(e) => setAccountNumber(e.target.value)}
              placeholder="Account Number"
              className="rounded-lg border border-burgundy/20 px-3 py-2"
            />
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Notes (optional)"
              className="rounded-lg border border-burgundy/20 px-3 py-2 sm:col-span-2"
            />
            <div className="flex justify-end sm:col-span-2">
              <button
                type="submit"
                disabled={createBankMutation.isPending}
                className="inline-flex items-center gap-1.5 rounded-xl bg-burgundy px-4 py-2 font-medium text-blush-100 disabled:opacity-50"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Bank Account
              </button>
            </div>
          </form>
        ) : null}
      </div>
    </div>
  );
}
