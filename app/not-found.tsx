import React from "react";

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-blush-50 p-6 text-center text-burgundy">
      <p className="text-xs uppercase tracking-[0.28em] text-blush-400">
        404
      </p>
      <h1 className="mt-2 font-serif text-5xl">Page Not Found</h1>
      <p className="mt-3 max-w-md text-sm text-burgundy/75">
        We couldn&apos;t find the page you were looking for.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/customer"
          className="rounded-full bg-burgundy px-6 py-2.5 text-xs uppercase tracking-[0.2em] text-blush-100 transition hover:bg-burgundy-dark"
        >
          Customer Storefront
        </Link>
        <Link
          href="/admin/dashboard"
          className="rounded-full border border-burgundy/30 px-6 py-2.5 text-xs uppercase tracking-[0.2em] text-burgundy transition hover:border-burgundy"
        >
          Admin Dashboard
        </Link>
      </div>
    </div>
  );
}

