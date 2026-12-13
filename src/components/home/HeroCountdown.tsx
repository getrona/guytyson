"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(targetDate: Date): TimeLeft | null {
  const difference = targetDate.getTime() - new Date().getTime();

  if (difference <= 0) {
    return null;
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / 1000 / 60) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

interface HeroCountdownProps {
  releaseDate: string | null; // ISO date string
}

export function HeroCountdown({ releaseDate }: HeroCountdownProps) {
  const t = useTranslations("hero");
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);

    if (!releaseDate) {
      return;
    }

    const targetDate = new Date(releaseDate);

    // Initial calculation
    setTimeLeft(calculateTimeLeft(targetDate));

    // Update every second
    const timer = setInterval(() => {
      const remaining = calculateTimeLeft(targetDate);
      setTimeLeft(remaining);

      // Clear interval when countdown reaches zero
      if (!remaining) {
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [releaseDate]);

  // Don't render on server to avoid hydration mismatch
  if (!isClient) {
    return (
      <div className="h-20 flex items-center justify-center">
        <div className="font-mono text-sm text-ash uppercase tracking-wider">
          {releaseDate ? t("comingSoon") : t("outNow")}
        </div>
      </div>
    );
  }

  // If no release date or date has passed, show "Out now"
  if (!releaseDate || timeLeft === null) {
    return (
      <div className="font-mono text-sm text-ash uppercase tracking-wider">
        {t("outNow")}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 md:gap-4">
      <div className="text-center">
        <div className="font-mono text-3xl md:text-5xl font-medium text-bone tabular-nums">
          {String(timeLeft.days).padStart(2, "0")}
        </div>
        <div className="font-mono text-xs text-ash uppercase tracking-wider mt-1">
          {t("days")}
        </div>
      </div>

      <div className="text-ember text-2xl md:text-4xl font-mono">:</div>

      <div className="text-center">
        <div className="font-mono text-3xl md:text-5xl font-medium text-bone tabular-nums">
          {String(timeLeft.hours).padStart(2, "0")}
        </div>
        <div className="font-mono text-xs text-ash uppercase tracking-wider mt-1">
          {t("hours")}
        </div>
      </div>

      <div className="text-ember text-2xl md:text-4xl font-mono">:</div>

      <div className="text-center">
        <div className="font-mono text-3xl md:text-5xl font-medium text-bone tabular-nums">
          {String(timeLeft.minutes).padStart(2, "0")}
        </div>
        <div className="font-mono text-xs text-ash uppercase tracking-wider mt-1">
          {t("minutes")}
        </div>
      </div>

      <div className="text-ember text-2xl md:text-4xl font-mono">:</div>

      <div className="text-center">
        <div className="font-mono text-3xl md:text-5xl font-medium text-bone tabular-nums">
          {String(timeLeft.seconds).padStart(2, "0")}
        </div>
        <div className="font-mono text-xs text-ash uppercase tracking-wider mt-1">
          {t("seconds")}
        </div>
      </div>
    </div>
  );
}
