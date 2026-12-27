import type { CurrencyCode, Product } from "@/types/api";

type PriceSource =
  | number
  | Pick<Product, "price" | "priceLKR">;

const DEFAULT_EXCHANGE_RATE_LKR = 300;

export function getPriceAmount(
  source: PriceSource,
  currency: CurrencyCode,
  exchangeRateLKR: number = DEFAULT_EXCHANGE_RATE_LKR
): number {
  if (typeof source === "number") {
    return currency === "LKR" ? source * exchangeRateLKR : source;
  }

  if (currency === "LKR") {
    if (typeof source.priceLKR === "number" && source.priceLKR > 0) {
      return source.priceLKR;
    }
    return source.price * exchangeRateLKR;
  }

  return source.price;
}

export function formatPrice(
  source: PriceSource,
  currency: CurrencyCode,
  exchangeRateLKR: number = DEFAULT_EXCHANGE_RATE_LKR
): string {
  const amount = getPriceAmount(source, currency, exchangeRateLKR);

  if (currency === "LKR") {
    return `LKR ${Math.round(amount).toLocaleString("en-LK")}`;
  }

  return `$${amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
