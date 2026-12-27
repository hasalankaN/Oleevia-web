"use client";

import React from "react";
import { ApiError } from "@/utils/axios";

interface AdminErrorInlineProps {
  error: unknown;
}

export function AdminErrorInline({ error }: AdminErrorInlineProps) {
  if (!error) return null;

  const isApi = error instanceof ApiError;
  const message = isApi
    ? error.message
    : error instanceof Error
      ? error.message
      : "An error occurred.";
  const details = isApi ? error.details : undefined;

  return (
    <div
      role="alert"
      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700"
    >
      <p className="font-semibold">{message}</p>
      {details && details.length > 0 ? (
        <ul className="mt-1.5 list-disc space-y-0.5 pl-4">
          {details.map((detail, idx) => (
            <li key={idx}>{detail}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
