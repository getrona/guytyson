"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { FadeUp } from "@/components/ui/FadeUp";
import { MonoLabel } from "@/components/ui/MonoLabel";

interface FeaturedVideoProps {
  youtubeId: string;
  title?: string;
}

export function FeaturedVideoClient({ youtubeId, title }: FeaturedVideoProps) {
  const t = useTranslations("home");
  const [isLoaded, setIsLoaded] = useState(false);

  const thumbnailUrl = `https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`;
  const embedUrl = `https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`;

  return (
    <section className="py-16 md:py-24 px-4 md:px-6 lg:px-12">
      <div className="max-w-[1440px] mx-auto">
        <FadeUp>
          <MonoLabel className="mb-8 md:mb-12">{t("watch")}</MonoLabel>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div className="relative aspect-video max-w-4xl mx-auto bg-night rounded-sm overflow-hidden">
            {!isLoaded ? (
              // Thumbnail with play button
              <button
                onClick={() => setIsLoaded(true)}
                className="relative w-full h-full group cursor-pointer"
                aria-label={t("loadVideo")}
              >
                <Image
                  src={thumbnailUrl}
                  alt={title || "Video"}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 896px"
                />

                {/* Dark overlay on hover */}
                <div className="absolute inset-0 bg-ink/40 group-hover:bg-ink/60 transition-colors" />

                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-gold/90 group-hover:bg-gold transition-all flex items-center justify-center group-hover:scale-110">
                    <svg
                      className="w-8 h-8 md:w-10 md:h-10 text-ink ml-1"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>

                {/* Title overlay */}
                {title && (
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-ink to-transparent">
                    <p className="text-bone text-lg md:text-xl font-medium">
                      {title}
                    </p>
                  </div>
                )}
              </button>
            ) : (
              // YouTube iframe
              <iframe
                src={embedUrl}
                title={title || "Video"}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            )}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
