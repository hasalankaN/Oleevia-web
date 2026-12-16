"use client";

import React, { useEffect, useState } from "react";

import { useRouter } from "next/navigation";

import { useStorefrontStore } from "@/store/storefrontStore";

export function StoryOverlay() {
  const router = useRouter();

  const activeStory = useStorefrontStore((s) => s.activeStory);
  const closeStory = useStorefrontStore((s) => s.closeStory);
  const setActiveCategory = useStorefrontStore((s) => s.setActiveCategory);

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!activeStory) {
      setProgress(0);

      return;
    }

    setProgress(0);
    const frame = requestAnimationFrame(() => setProgress(100));

    const timer = setTimeout(() => {
      closeStory();
    }, 3900);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, [activeStory, closeStory]);

  if (!activeStory) return null;

  const handleExplore = () => {
    const targetCategory = activeStory.targetCategory;
    setActiveCategory(targetCategory);
    closeStory();
    router.push(
      targetCategory === "All"
        ? "/customer/new-arrivals"
        : `/customer/new-arrivals?category=${encodeURIComponent(targetCategory)}`
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center sm:p-4">
      <div
        onClick={closeStory}
        className="hidden sm:block absolute inset-0 bg-burgundy/65 backdrop-blur-md"
      />

      <div className="relative w-full h-full sm:max-w-md sm:h-[82vh] sm:rounded-3xl overflow-hidden bg-burgundy text-blush-50 flex flex-col justify-between p-5 sm:p-6 shadow-2xl">
        <img
          src={activeStory.image}
          alt={activeStory.title}
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-burgundy via-burgundy/30 to-burgundy/70" />

        <div className="relative z-10 space-y-3 pt-2">
          <div className="w-full h-1 bg-blush-100/25 rounded-full overflow-hidden">
            <div
              className="h-full bg-blush-100 transition-all ease-linear"
              style={{ width: `${progress}%`, transitionDuration: "3800ms" }}
            />
          </div>
          <div className="flex items-center justify-between">
            <span className="font-serif italic text-lg text-blush-100">
              Oleeviya Stories
            </span>
            <button
              onClick={closeStory}
              aria-label="Close Story"
              className="p-1.5 rounded-full bg-blush-100/20 text-blush-100 hover:bg-blush-100/30 transition"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="relative z-10 space-y-3 pb-4">
          <h3 className="font-serif text-4xl text-blush-50">
            {activeStory.title}
          </h3>
          <p className="text-xs sm:text-sm text-blush-100/90 leading-relaxed font-light">
            {activeStory.caption}
          </p>
          <button
            onClick={handleExplore}
            className="w-full py-3.5 rounded-full bg-blush-100 text-burgundy text-[11px] uppercase tracking-[0.22em] font-semibold mt-2 active:scale-[0.98] transition"
          >
            Explore Edit
          </button>
        </div>
      </div>
    </div>
  );
}
