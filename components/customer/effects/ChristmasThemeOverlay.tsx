"use client";

import React, { useEffect, useRef } from "react";

import { useStorefrontStore } from "@/store/storefrontStore";
import type { SnowIntensity } from "@/types/product";

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  opacity: number;
  swayOffset: number;
  swayAmp: number;
  isGold: boolean;
}

const FLAKE_COUNTS: Record<SnowIntensity, number> = {
  gentle: 45,
  festive: 90,
  blizzard: 145,
};

export function ChristmasThemeOverlay() {
  const christmasThemeEnabled = useStorefrontStore(
    (s) => s.appSettings.christmasThemeEnabled
  );
  const snowIntensity = useStorefrontStore(
    (s) => s.appSettings.snowIntensity
  );
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!christmasThemeEnabled) return;

    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let animationFrameId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    const count = FLAKE_COUNTS[snowIntensity] ?? 90;
    const speedMultiplier =
      snowIntensity === "blizzard"
        ? 1.45
        : snowIntensity === "gentle"
          ? 0.75
          : 1;

    const flakes: Snowflake[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2.8 + 1.1,
      speedY: (Math.random() * 1.1 + 0.45) * speedMultiplier,
      speedX: (Math.random() - 0.5) * 0.4,
      opacity: Math.random() * 0.55 + 0.3,
      swayOffset: Math.random() * Math.PI * 2,
      swayAmp: Math.random() * 0.6 + 0.2,
      isGold: Math.random() < 0.14,
    }));

    let tick = 0;

    const render = () => {
      tick += 0.015;
      ctx.clearRect(0, 0, width, height);

      for (const flake of flakes) {
        flake.y += flake.speedY;
        flake.x +=
          flake.speedX + Math.sin(tick + flake.swayOffset) * flake.swayAmp;

        if (flake.y > height + 8) {
          flake.y = -8;
          flake.x = Math.random() * width;
        }
        if (flake.x > width + 8) {
          flake.x = -8;
        } else if (flake.x < -8) {
          flake.x = width + 8;
        }

        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);

        if (flake.isGold) {
          ctx.fillStyle = `rgba(218, 178, 112, ${flake.opacity})`;
        } else {
          ctx.fillStyle = `rgba(255, 252, 250, ${flake.opacity})`;
        }

        ctx.shadowColor = flake.isGold
          ? "rgba(218, 178, 112, 0.5)"
          : "rgba(255, 255, 255, 0.75)";
        ctx.shadowBlur = flake.radius * 2;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, [christmasThemeEnabled, snowIntensity]);

  if (!christmasThemeEnabled) return null;

  return (
    <>
      {/* Subtle Festive Frosted Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 shadow-[inset_0_0_90px_rgba(255,250,247,0.45)]"
      />
      {/* 60fps Snowfall Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 w-full h-full"
      />
    </>
  );
}
