import React from "react";

interface OleeviaLoadingScreenProps {
  className?: string;
}

export function OleeviaLoadingScreen({
  className = "",
}: OleeviaLoadingScreenProps) {
  return (
    <div
      className={`fixed inset-0 z-[9999] bg-blush-100 flex flex-col items-center justify-center overflow-hidden ${className}`}
    >
      {/* Decorative Soft Blush Circles */}
      <div className="pointer-events-none absolute -top-16 -right-16 w-52 h-52 sm:w-80 sm:h-80 rounded-full bg-blush-200/80" />
      <div className="pointer-events-none absolute -bottom-20 -left-16 w-64 h-64 sm:w-96 sm:h-96 rounded-full bg-blush-200/80" />

      <div className="relative flex flex-col items-center">
        <svg
          width="110"
          height="65"
          viewBox="0 0 160 95"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="mb-2"
        >
          <path
            className="bow-path"
            d="M80 46C62 22 25 14 21 35C18 52 54 56 80 46Z"
            stroke="#59121C"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="bow-path"
            d="M74 44C58 31 36 28 31 36"
            stroke="#59121C"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            className="bow-path"
            d="M80 46C98 22 135 14 139 35C142 52 106 56 80 46Z"
            stroke="#59121C"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="bow-path"
            d="M86 44C102 31 124 28 129 36"
            stroke="#59121C"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            className="bow-path"
            d="M78 48C66 64 52 78 42 86"
            stroke="#59121C"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            className="bow-path"
            d="M82 48C94 64 108 78 118 86"
            stroke="#59121C"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <circle cx="80" cy="46" r="5" fill="#59121C" />
        </svg>
        <span className="font-serif text-3xl sm:text-4xl tracking-wide text-burgundy opacity-90">
          Oleeviya
        </span>
        <span className="text-[10px] tracking-[0.38em] uppercase text-burgundy/75 mt-1">
          Find your everyday elegance
        </span>
      </div>
    </div>
  );
}

