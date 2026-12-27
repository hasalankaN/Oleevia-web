"use client";

import React from "react";

interface StorefrontErrorProps {
  message?: string;
  onRetry?: () => void;
}

export function StorefrontErrorState({
  message = "We couldn't load the latest collection right now.",
  onRetry,
}: StorefrontErrorProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50/70 px-6 py-12 text-center">
      <p className="text-sm font-medium text-neutral-800">{message}</p>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 inline-flex items-center justify-center rounded-full border border-neutral-900 bg-neutral-900 px-5 py-2 text-xs font-medium uppercase tracking-wider text-white transition hover:bg-neutral-800"
        >
          Retry
        </button>
      ) : null}
    </div>
  );
}

export function StorefrontGridSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="animate-pulse space-y-3">
          <div className="aspect-[3/4] w-full rounded-lg bg-neutral-200/80" />
          <div className="h-3.5 w-3/4 rounded bg-neutral-200/80" />
          <div className="h-3 w-1/3 rounded bg-neutral-200/80" />
        </div>
      ))}
    </div>
  );
}
