"use client";

import { useEffect, useRef } from "react";
import { diasporaCities } from "@/content/diaspora-cities";

export function DiasporaCities() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const container = containerRef.current;
    if (!container) return;

    // Duplicate cities for seamless loop
    const content = container.querySelector(".marquee-content");
    if (!content) return;

    // Clone the content for infinite scroll
    const clone = content.cloneNode(true);
    container.appendChild(clone);

    return () => {
      // Cleanup clones if any
      const clones = container.querySelectorAll(".marquee-content");
      if (clones.length > 1) {
        Array.from(clones)
          .slice(1)
          .forEach((node) => node.remove());
      }
    };
  }, []);

  return (
    <div className="relative overflow-hidden py-8">
      {/* Gradient fade edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent" />

      {/* Scrolling container */}
      <div
        ref={containerRef}
        className="flex gap-8 motion-safe:animate-marquee"
      >
        <div className="marquee-content flex shrink-0 items-center gap-8">
          {diasporaCities.map((city, index) => (
            <span key={index} className="flex items-center gap-8">
              <span className="font-serif text-3xl md:text-4xl text-bone/80 whitespace-nowrap">
                {city}
              </span>
              {index < diasporaCities.length - 1 && (
                <span className="inline-block h-2 w-2 rounded-full bg-gold/60" />
              )}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
