"use client";

import { useState, useEffect } from "react";

export function HeroVideo() {
  const [videoExists, setVideoExists] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    // Check for reduced motion preference
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(motionQuery.matches);

    // Listen for changes
    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    motionQuery.addEventListener("change", handleChange);

    // Check if video file exists
    fetch("/media/hero.mp4", { method: "HEAD" })
      .then((response) => {
        setVideoExists(response.ok);
      })
      .catch(() => {
        setVideoExists(false);
      });

    return () => {
      motionQuery.removeEventListener("change", handleChange);
    };
  }, []);

  // Don't show video if reduced motion is preferred or video doesn't exist
  if (prefersReducedMotion || !videoExists) {
    return null;
  }

  return (
    <div className="absolute inset-0 hidden motion-safe:block">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover animate-ken-burns"
        poster="/media/hero-my-baby-man.jpeg"
      >
        <source src="/media/hero.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
