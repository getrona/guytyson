"use client";

import { useLocale } from "next-intl";
import { timeline } from "@/content/timeline";
import { cn } from "@/lib/utils";

export function Timeline() {
  const locale = useLocale() as "fr" | "ht" | "en" | "es";

  return (
    <div className="relative">
      {/* Desktop: Horizontal scroll-snap */}
      <div className="hidden md:block overflow-x-auto pb-8">
        <div className="flex gap-16 min-w-max px-4 snap-x snap-mandatory">
          {timeline.map((item, index) => (
            <div
              key={index}
              className={cn(
                "snap-start flex-shrink-0 w-80 text-center",
                item.isUpcoming && "text-ember"
              )}
            >
              {/* Year as huge outline number */}
              <div
                className={cn(
                  "font-serif text-[clamp(6rem,12vw,10rem)] leading-none mb-6",
                  item.year ? "text-transparent outline-text" : "text-ash/40"
                )}
              >
                {item.year || "•"}
              </div>

              {/* Event description */}
              <p
                className={cn(
                  "text-lg leading-relaxed",
                  item.isUpcoming ? "text-ember font-medium" : "text-bone"
                )}
              >
                {item[locale]}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile: Vertical stack */}
      <div className="md:hidden space-y-12">
        {timeline.map((item, index) => (
          <div
            key={index}
            className={cn(
              "text-center",
              item.isUpcoming && "text-ember"
            )}
          >
            {/* Year */}
            <div
              className={cn(
                "font-serif text-6xl leading-none mb-4",
                item.year ? "text-transparent outline-text" : "text-ash/40"
              )}
            >
              {item.year || "•"}
            </div>

            {/* Event description */}
            <p
              className={cn(
                "text-base leading-relaxed px-4",
                item.isUpcoming ? "text-ember font-medium" : "text-bone"
              )}
            >
              {item[locale]}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
