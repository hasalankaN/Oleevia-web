import React from "react";

import { SparkleIcon } from "./SparkleIcon";

interface BrandLogoProps {
  variant?: "navbar" | "footer";
}

export function BrandLogo({ variant = "navbar" }: BrandLogoProps) {
  if (variant === "footer") {
    return (
      <div className="inline-flex flex-col items-start">
        <svg
          width="54"
          height="30"
          viewBox="0 0 160 95"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="-mb-1.5"
        >
          <path
            d="M80 46C62 22 25 14 21 35C18 52 54 56 80 46Z"
            stroke="#F5DFD8"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M80 46C98 22 135 14 139 35C142 52 106 56 80 46Z"
            stroke="#F5DFD8"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M78 48C66 64 52 78 42 86"
            stroke="#F5DFD8"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M82 48C94 64 108 78 118 86"
            stroke="#F5DFD8"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="80" cy="46" r="5" fill="#F5DFD8" />
        </svg>
        <span className="font-serif text-3xl sm:text-4xl text-blush-100">
          Oleeviya
        </span>
        <span className="text-[9px] tracking-[0.38em] uppercase text-blush-200/80 mt-0.5">
          CLOTHING
        </span>
      </div>
    );
  }

  return (
    <div className="relative flex flex-col items-center">
      <svg
        viewBox="0 0 160 95"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-10 h-6 sm:w-14 sm:h-8 -mb-1.5 sm:-mb-2 transition-transform duration-500 group-hover:scale-105"
      >
        <path
          d="M80 46C62 22 25 14 21 35C18 52 54 56 80 46Z"
          stroke="#59121C"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M74 44C58 31 36 28 31 36"
          stroke="#59121C"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M80 46C98 22 135 14 139 35C142 52 106 56 80 46Z"
          stroke="#59121C"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M86 44C102 31 124 28 129 36"
          stroke="#59121C"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M78 48C66 64 52 78 42 86"
          stroke="#59121C"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M82 48C94 64 108 78 118 86"
          stroke="#59121C"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle cx="80" cy="46" r="5.5" fill="#59121C" />
      </svg>
      <div className="flex items-center relative">
        <span className="font-serif text-2xl sm:text-3xl lg:text-4xl font-medium tracking-tight text-burgundy leading-none">
          Oleeviya
        </span>
        <SparkleIcon className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-burgundy -mt-3 sm:-mt-4 ml-0.5 sm:ml-1 animate-twinkle" />
      </div>
      <div className="hidden sm:flex items-center space-x-2 mt-0.5">
        <span className="w-5 h-[1px] bg-burgundy/60" />
        <span className="text-[8px] sm:text-[9px] tracking-[0.38em] uppercase font-medium text-burgundy">
          CLOTHING
        </span>
        <span className="w-5 h-[1px] bg-burgundy/60" />
      </div>
    </div>
  );
}
