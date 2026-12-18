"use client";

import React, { useEffect } from "react";

import { Banknote, CreditCard, Landmark, Upload, X } from "lucide-react";

import { readFileAsOptimizedDataUrl } from "@/lib/imageUpload";
import {
  DEFAULT_BANK_ACCOUNTS,
  DEFAULT_ENABLED_PAYMENT_METHODS,
  useStorefrontStore,
} from "@/store/storefrontStore";
import type { PaymentMethod } from "@/types/product";

interface PaymentMethodSelectorProps {
  paymentMethod: PaymentMethod;
  onPaymentMethodChange: (method: PaymentMethod) => void;
  bankSlipImage: string;
  onBankSlipChange: (dataUrl: string) => void;
}

const PAYMENT_OPTIONS: {
  value: PaymentMethod;
  label: string;
  sub: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    value: "Cash on Delivery",
    label: "Cash on Delivery",
    sub: "Pay at doorstep",
    icon: Banknote,
  },
  {
    value: "Online Bank Transfer",
    label: "Online Bank Transfer",
    sub: "Upload slip",
    icon: Landmark,
  },
  {
    value: "Card",
    label: "Card",
    sub: "Visa / Mastercard",
    icon: CreditCard,
  },
];

export function PaymentMethodSelector({
  paymentMethod,
  onPaymentMethodChange,
  bankSlipImage,
  onBankSlipChange,
}: PaymentMethodSelectorProps) {
  const appSettings = useStorefrontStore((s) => s.appSettings);
  const showToast = useStorefrontStore((s) => s.showToast);

  const enabledMethods =
    appSettings.enabledPaymentMethods &&
    appSettings.enabledPaymentMethods.length > 0
      ? appSettings.enabledPaymentMethods
      : DEFAULT_ENABLED_PAYMENT_METHODS;

  const visibleOptions = PAYMENT_OPTIONS.filter((opt) =>
    enabledMethods.includes(opt.value)
  );

  const activeBankAccounts = (
    appSettings.bankAccounts ?? DEFAULT_BANK_ACCOUNTS
  ).filter((acc) => acc.active);

  useEffect(() => {
    if (!enabledMethods.includes(paymentMethod) && enabledMethods[0]) {
      onPaymentMethodChange(enabledMethods[0]);
    }
  }, [enabledMethods, paymentMethod, onPaymentMethodChange]);

  const handleSlipUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    try {
      const dataUrl = await readFileAsOptimizedDataUrl(file);

      onBankSlipChange(dataUrl);
      showToast("Bank transfer slip uploaded");
    } catch {
      showToast("Could not read selected slip image");
    } finally {
      e.target.value = "";
    }
  };

  return (
    <div className="space-y-3 pt-1">
      <label className="text-[11px] uppercase tracking-widest text-burgundy/75 block font-semibold">
        Payment Method
      </label>

      <div
        className={`grid grid-cols-1 gap-2.5 ${
          visibleOptions.length === 2
            ? "sm:grid-cols-2"
            : visibleOptions.length === 1
              ? "sm:grid-cols-1"
              : "sm:grid-cols-3"
        }`}
      >
        {visibleOptions.map((opt) => {
          const Icon = opt.icon;
          const isSelected = paymentMethod === opt.value;

          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onPaymentMethodChange(opt.value)}
              className={`text-left p-3 rounded-2xl border transition flex items-start gap-2.5 ${
                isSelected
                  ? "bg-burgundy text-blush-100 border-burgundy shadow-sm"
                  : "bg-blush-50 text-burgundy border-burgundy/20 hover:border-burgundy/50"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0 mt-0.5" />
              <div className="min-w-0">
                <p className="text-xs font-semibold leading-tight">
                  {opt.label}
                </p>
                <p
                  className={`text-[10px] mt-0.5 ${
                    isSelected ? "text-blush-200/85" : "text-burgundy/60"
                  }`}
                >
                  {opt.sub}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {paymentMethod === "Online Bank Transfer" && (
        <div className="p-4 rounded-2xl bg-blush-50 border border-burgundy/20 space-y-3">
          <div className="text-xs text-burgundy/80 space-y-2">
            <p className="font-semibold text-burgundy uppercase tracking-wider text-[10px]">
              Boutique Bank Account Details
            </p>
            {activeBankAccounts.length === 0 ? (
              <p className="text-xs text-burgundy/65 italic">
                Bank account details are currently being updated by our team.
              </p>
            ) : (
              <div className="space-y-2">
                {activeBankAccounts.map((acc) => (
                  <div
                    key={acc.id}
                    className="p-2.5 rounded-xl bg-blush-100/60 border border-burgundy/10 space-y-0.5"
                  >
                    <p>
                      Bank:{" "}
                      <strong className="text-burgundy">{acc.bankName}</strong>{" "}
                      &bull; Branch:{" "}
                      <strong className="text-burgundy">{acc.branch}</strong>
                    </p>
                    <p>
                      Account Name:{" "}
                      <strong className="text-burgundy">
                        {acc.accountName}
                      </strong>{" "}
                      &bull; Acc No:{" "}
                      <strong className="text-burgundy font-semibold">
                        {acc.accountNumber}
                      </strong>
                    </p>
                    {acc.notes && (
                      <p className="text-[11px] text-burgundy/65 italic">
                        {acc.notes}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-2 pt-2 border-t border-burgundy/10">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-burgundy">
                Upload Payment Slip (Required)
              </span>
              <label className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-burgundy text-blush-100 text-[10px] uppercase tracking-wider font-medium cursor-pointer hover:bg-burgundy-dark transition shrink-0">
                <Upload className="w-3 h-3" />
                <span>{bankSlipImage ? "Change Slip" : "Upload Slip"}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleSlipUpload}
                />
              </label>
            </div>

            {bankSlipImage ? (
              <div className="relative inline-flex items-center gap-3 p-2.5 rounded-xl bg-blush-100/70 border border-burgundy/15 w-full">
                <img
                  src={bankSlipImage}
                  alt="Uploaded bank transfer slip"
                  className="w-16 h-20 object-cover rounded-lg bg-blush-200 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-burgundy">
                    Transfer slip attached
                  </p>
                  <p className="text-[11px] text-burgundy/65">
                    Admin will verify this slip before accepting your order.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onBankSlipChange("")}
                  aria-label="Remove bank slip"
                  className="p-1.5 rounded-full text-burgundy/65 hover:text-burgundy hover:bg-blush-50 transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <p className="text-[11px] text-burgundy/65 italic">
                Please upload a screenshot or photo of your bank transfer
                receipt.
              </p>
            )}
          </div>
        </div>
      )}

      {paymentMethod === "Card" && (
        <div className="p-3.5 rounded-2xl bg-blush-50 border border-burgundy/15 text-xs text-burgundy/80">
          Secure Visa / Mastercard checkout. Your order will be marked as paid
          upon submission and confirmed by our boutique team.
        </div>
      )}

      {paymentMethod === "Cash on Delivery" && (
        <div className="p-3.5 rounded-2xl bg-blush-50 border border-burgundy/15 text-xs text-burgundy/80">
          Pay in cash when your Oleeviya parcel arrives at your doorstep.
        </div>
      )}
    </div>
  );
}
