"use client";

import React, { useEffect, useState } from "react";

import { OleeviaLoadingScreen } from "./OleeviaLoadingScreen";

interface StorePreloaderProps {
  onComplete?: () => void;
}

export function StorePreloader({ onComplete }: StorePreloaderProps) {
  const [curtainUp, setCurtainUp] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurtainUp(true);
      onComplete?.();
    }, 1150);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div aria-hidden="true">
      <OleeviaLoadingScreen
        className={`transition-all duration-1000 ease-out ${
          curtainUp
            ? "-translate-y-full pointer-events-none opacity-0"
            : "translate-y-0 opacity-100"
        }`}
      />
    </div>
  );
}

