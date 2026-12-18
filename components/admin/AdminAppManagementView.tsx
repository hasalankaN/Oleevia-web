"use client";

import React, { useState } from "react";

import Link from "next/link";

import {
  Landmark,
  Pencil,
  Plus,
  Snowflake,
  Sparkles,
  Store,
  Trash2,
  X,
} from "lucide-react";

import {
  DEFAULT_BANK_ACCOUNTS,
  DEFAULT_ENABLED_PAYMENT_METHODS,
  useStorefrontStore,
} from "@/store/storefrontStore";
import type {
  BankAccountDetail,
  PaymentMethod,
  SnowIntensity,
} from "@/types/product";

const INTENSITY_OPTIONS: {
  value: SnowIntensity;
  label: string;
  desc: string;
}[] = [
  { value: "gentle", label: "Gentle Flurries", desc: "Soft & minimal drift" },
  { value: "festive", label: "Festive Snowfall", desc: "Balanced luxury snow" },
  { value: "blizzard", label: "Winter Wonderland", desc: "Rich snowfall glow" },
];

const ALL_PAYMENT_METHODS: {
  value: PaymentMethod;
  label: string;
  desc: string;
}[] = [
  {
    value: "Cash on Delivery",
    label: "Cash on Delivery",
    desc: "Customer pays cash at parcel delivery",
  },
  {
    value: "Online Bank Transfer",
    label: "Online Bank Transfer",
    desc: "Customer transfers & uploads payment slip",
  },
  {
    value: "Card",
    label: "Card Payment",
    desc: "Visa / Mastercard online checkout",
  },
];

export function AdminAppManagementView() {
  const appSettings = useStorefrontStore((s) => s.appSettings);
  const currency = useStorefrontStore((s) => s.currency);
  const updateAppSettings = useStorefrontStore((s) => s.updateAppSettings);
  const addBankAccount = useStorefrontStore((s) => s.addBankAccount);
  const updateBankAccount = useStorefrontStore((s) => s.updateBankAccount);
  const deleteBankAccount = useStorefrontStore((s) => s.deleteBankAccount);
  const toggleCurrency = useStorefrontStore((s) => s.toggleCurrency);
  const showToast = useStorefrontStore((s) => s.showToast);

  const bankAccounts = appSettings.bankAccounts ?? DEFAULT_BANK_ACCOUNTS;
  const enabledPaymentMethods =
    appSettings.enabledPaymentMethods ?? DEFAULT_ENABLED_PAYMENT_METHODS;

  const [isBankModalOpen, setIsBankModalOpen] = useState(false);
  const [editingBank, setEditingBank] = useState<BankAccountDetail | null>(
    null
  );
  const [bankName, setBankName] = useState("");
  const [branch, setBranch] = useState("");
  const [accountName, setAccountName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [notes, setNotes] = useState("");
  const [active, setActive] = useState(true);

  const handleToggleChristmas = () => {
    const next = !appSettings.christmasThemeEnabled;

    updateAppSettings({ christmasThemeEnabled: next });
    showToast(
      next
        ? "Christmas Snowfall Theme turned ON"
        : "Christmas Snowfall Theme turned OFF"
    );
  };

  const handleTogglePaymentMethod = (method: PaymentMethod) => {
    const exists = enabledPaymentMethods.includes(method);

    if (exists && enabledPaymentMethods.length === 1) {
      showToast("At least one payment method must remain enabled");

      return;
    }

    const next = exists
      ? enabledPaymentMethods.filter((m) => m !== method)
      : [...enabledPaymentMethods, method];

    updateAppSettings({ enabledPaymentMethods: next });
    showToast(
      exists
        ? `${method} disabled at checkout`
        : `${method} enabled at checkout`
    );
  };

  const openCreateBankModal = () => {
    setEditingBank(null);
    setBankName("");
    setBranch("");
    setAccountName("Oleeviya Clothing (Pvt) Ltd");
    setAccountNumber("");
    setNotes("Please use your name or Order ID as the transfer reference.");
    setActive(true);
    setIsBankModalOpen(true);
  };

  const openEditBankModal = (bank: BankAccountDetail) => {
    setEditingBank(bank);
    setBankName(bank.bankName);
    setBranch(bank.branch);
    setAccountName(bank.accountName);
    setAccountNumber(bank.accountNumber);
    setNotes(bank.notes ?? "");
    setActive(bank.active);
    setIsBankModalOpen(true);
  };

  const handleBankSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!bankName.trim() || !accountName.trim() || !accountNumber.trim()) {
      return;
    }

    const payload = {
      bankName: bankName.trim(),
      branch: branch.trim() || "Main Branch",
      accountName: accountName.trim(),
      accountNumber: accountNumber.trim(),
      notes: notes.trim(),
      active,
    };

    if (editingBank) {
      updateBankAccount(editingBank.id, payload);
      showToast(`Updated ${payload.bankName} account`);
    } else {
      addBankAccount(payload);
      showToast(`Added ${payload.bankName} account`);
    }

    setIsBankModalOpen(false);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.26em] text-blush-400 font-semibold">
            Storefront Experience &amp; Payments
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-burgundy mt-1">
            App Management &amp; Bank Settings
          </h1>
          <p className="text-xs sm:text-sm text-burgundy/70 mt-1">
            Control bank account details, accepted payment methods, seasonal
            visual effects, and storefront display preferences in real time.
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

      {/* Payment Methods & Bank Account Management Card */}
      <div className="rounded-3xl overflow-hidden border border-burgundy/15 bg-blush-100/60 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-burgundy/10 pb-5">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-blush-50 flex items-center justify-center text-burgundy shrink-0">
              <Landmark className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-[0.24em] text-blush-400 font-semibold">
                Checkout Configuration
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-burgundy">
                Bank Accounts &amp; Payment Methods
              </h2>
              <p className="text-xs text-burgundy/70 mt-0.5">
                Bank details added here are displayed directly to customers when
                they choose Online Bank Transfer.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={openCreateBankModal}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-burgundy text-blush-100 text-xs uppercase tracking-[0.18em] font-medium hover:bg-burgundy-dark transition shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Bank Account</span>
          </button>
        </div>

        {/* Payment Method Toggles */}
        <div className="space-y-2.5">
          <label className="text-xs uppercase tracking-[0.2em] text-burgundy/75 font-semibold block">
            Accepted Payment Methods
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {ALL_PAYMENT_METHODS.map((pm) => {
              const isEnabled = enabledPaymentMethods.includes(pm.value);

              return (
                <button
                  key={pm.value}
                  type="button"
                  onClick={() => handleTogglePaymentMethod(pm.value)}
                  className={`text-left p-4 rounded-2xl border transition flex items-start justify-between gap-3 ${
                    isEnabled
                      ? "bg-blush-50 border-burgundy/35 text-burgundy shadow-sm"
                      : "bg-blush-50/40 border-burgundy/10 text-burgundy/55"
                  }`}
                >
                  <div>
                    <p className="text-sm font-semibold">{pm.label}</p>
                    <p className="text-[11px] mt-0.5 opacity-80">{pm.desc}</p>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-semibold shrink-0 ${
                      isEnabled
                        ? "bg-burgundy text-blush-100"
                        : "bg-burgundy/10 text-burgundy/60"
                    }`}
                  >
                    {isEnabled ? "ON" : "OFF"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Configured Bank Accounts List */}
        <div className="space-y-3 pt-2 border-t border-burgundy/10">
          <label className="text-xs uppercase tracking-[0.2em] text-burgundy/75 font-semibold block">
            Bank Transfer Accounts ({bankAccounts.length})
          </label>

          {bankAccounts.length === 0 ? (
            <div className="p-6 rounded-2xl bg-blush-50 border border-burgundy/10 text-center text-xs text-burgundy/70">
              No bank accounts configured yet. Click &quot;Add Bank Account&quot;
              above to add one.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {bankAccounts.map((bank) => (
                <div
                  key={bank.id}
                  className="p-4 sm:p-5 rounded-2xl bg-blush-50 border border-burgundy/15 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-serif text-xl text-burgundy">
                        {bank.bankName}
                      </h3>
                      <button
                        type="button"
                        onClick={() => {
                          updateBankAccount(bank.id, { active: !bank.active });
                          showToast(
                            bank.active
                              ? `${bank.bankName} hidden from checkout`
                              : `${bank.bankName} activated for checkout`
                          );
                        }}
                        className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-semibold transition ${
                          bank.active
                            ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                            : "bg-burgundy/10 text-burgundy/60"
                        }`}
                      >
                        {bank.active ? "Active" : "Hidden"}
                      </button>
                    </div>
                    <p className="text-xs text-burgundy/75">
                      Account Name:{" "}
                      <strong className="text-burgundy">
                        {bank.accountName}
                      </strong>
                    </p>
                    <p className="text-xs text-burgundy/75">
                      Account No:{" "}
                      <strong className="text-burgundy font-semibold">
                        {bank.accountNumber}
                      </strong>{" "}
                      &bull; Branch:{" "}
                      <strong className="text-burgundy">{bank.branch}</strong>
                    </p>
                    {bank.notes && (
                      <p className="text-[11px] text-burgundy/65 italic pt-1">
                        {bank.notes}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2 border-t border-burgundy/10">
                    <button
                      type="button"
                      onClick={() => openEditBankModal(bank)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-blush-100/70 border border-burgundy/15 text-xs font-medium text-burgundy hover:bg-burgundy hover:text-blush-100 transition"
                    >
                      <Pencil className="w-3 h-3" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        deleteBankAccount(bank.id);
                        showToast(`Removed ${bank.bankName} account`);
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-blush-100/70 border border-burgundy/15 text-xs font-medium text-burgundy/80 hover:bg-burgundy hover:text-blush-100 transition"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Christmas Season Snowfall Theme Card */}
      <div className="rounded-3xl overflow-hidden border border-burgundy/15 bg-blush-100/60 shadow-sm">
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

        <div className="p-6 sm:p-8 space-y-6 bg-blush-50/80">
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

      {/* Add / Edit Bank Account Modal */}
      {isBankModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div
            onClick={() => setIsBankModalOpen(false)}
            className="absolute inset-0 bg-burgundy/40 backdrop-blur-sm"
          />
          <form
            onSubmit={handleBankSubmit}
            className="relative z-10 w-full sm:max-w-lg bg-blush-50 rounded-t-3xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl border border-burgundy/15 space-y-4 max-h-[90dvh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl text-burgundy">
                {editingBank ? "Edit Bank Account" : "Add Bank Account"}
              </h2>
              <button
                type="button"
                onClick={() => setIsBankModalOpen(false)}
                className="p-2 rounded-full hover:bg-burgundy/10 text-burgundy"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1">
                  Bank Name
                </label>
                <input
                  type="text"
                  required
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                  placeholder="e.g. Commercial Bank"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-blush-100/60 border border-burgundy/20 text-sm text-burgundy focus:outline-none focus:border-burgundy"
                />
              </div>
              <div>
                <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1">
                  Branch
                </label>
                <input
                  type="text"
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                  placeholder="e.g. Cinnamon Gardens"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-blush-100/60 border border-burgundy/20 text-sm text-burgundy focus:outline-none focus:border-burgundy"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1">
                Account Holder Name
              </label>
              <input
                type="text"
                required
                value={accountName}
                onChange={(e) => setAccountName(e.target.value)}
                placeholder="Oleeviya Clothing (Pvt) Ltd"
                className="w-full px-3.5 py-2.5 rounded-xl bg-blush-100/60 border border-burgundy/20 text-sm text-burgundy focus:outline-none focus:border-burgundy"
              />
            </div>

            <div>
              <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1">
                Account Number
              </label>
              <input
                type="text"
                required
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                placeholder="8004 2190 44"
                className="w-full px-3.5 py-2.5 rounded-xl bg-blush-100/60 border border-burgundy/20 text-sm text-burgundy focus:outline-none focus:border-burgundy"
              />
            </div>

            <div>
              <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block mb-1">
                Transfer Instructions / Note (Optional)
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Please include your Order ID or full name as reference."
                className="w-full px-3.5 py-2.5 rounded-xl bg-blush-100/60 border border-burgundy/20 text-sm text-burgundy focus:outline-none focus:border-burgundy"
              />
            </div>

            <label className="flex items-center gap-2.5 text-sm text-burgundy cursor-pointer">
              <input
                type="checkbox"
                checked={active}
                onChange={(e) => setActive(e.target.checked)}
                className="rounded border-burgundy/30"
              />
              <span>Show this bank account on customer checkout</span>
            </label>

            <div className="flex justify-end gap-3 pt-3">
              <button
                type="button"
                onClick={() => setIsBankModalOpen(false)}
                className="px-5 py-2.5 rounded-full border border-burgundy/25 text-xs uppercase tracking-widest text-burgundy"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-burgundy text-blush-100 text-xs uppercase tracking-widest font-medium hover:bg-burgundy-dark transition"
              >
                {editingBank ? "Save Changes" : "Add Account"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
