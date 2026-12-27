"use client";

import { useEffect } from "react";

import { useBootstrap } from "@/hooks/useStorefront";
import {
  toUiAppSettings,
  toUiCategory,
  toUiProduct,
  toUiStory,
} from "@/lib/api/adapters";
import { useStorefrontStore } from "@/store/storefrontStore";

export function StorefrontBootstrapBridge() {
  const { data } = useBootstrap();

  useEffect(() => {
    if (!data) return;

    useStorefrontStore.setState((state) => ({
      categories: data.categories.map(toUiCategory),
      products: data.products.map(toUiProduct),
      stories: data.stories.map(toUiStory),
      appSettings: toUiAppSettings(data.appSettings),
      currency: state.currencyChosenByUser
        ? state.currency
        : data.appSettings.defaultCurrency ?? "LKR",
    }));
  }, [data]);

  return null;
}
