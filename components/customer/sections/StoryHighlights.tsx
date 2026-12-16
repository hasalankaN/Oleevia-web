"use client";

import React from "react";

import { useStorefrontStore } from "@/store/storefrontStore";

export function StoryHighlights() {
  const stories = useStorefrontStore((s) => s.stories);
  const appSettings = useStorefrontStore((s) => s.appSettings);
  const openStory = useStorefrontStore((s) => s.openStory);

  if (stories.length === 0) return null;

  const extraTopPadding =
    appSettings.christmasThemeEnabled && appSettings.showHolidayBanner
      ? "pt-28 sm:pt-36 lg:pt-40"
      : "pt-20 sm:pt-28 lg:pt-32";

  return (
    <section
      aria-label="Boutique Story Highlights"
      className={`${extraTopPadding} pb-2 sm:pb-4 bg-blush-100`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center lg:justify-center gap-4 sm:gap-6 overflow-x-auto no-scrollbar pb-2">
          {stories.map((story) => (
            <button
              key={story.id}
              onClick={() => openStory(story)}
              className="flex flex-col items-center shrink-0 group focus:outline-none"
            >
              <div className="story-ring w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-full transition-transform duration-300 group-hover:scale-105 group-active:scale-95">
                <img
                  src={story.thumb}
                  alt={story.label}
                  className="w-full h-full object-cover rounded-full border-2 border-blush-50"
                />
              </div>
              <span className="text-[10px] sm:text-[11px] font-medium tracking-wide text-burgundy mt-1.5">
                {story.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
