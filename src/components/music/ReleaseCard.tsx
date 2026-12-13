"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { cn } from "@/lib/utils";
import type { Release } from "@/db/schema";

interface ReleaseCardProps {
  release: Release;
  featured?: boolean;
}

const platformIcons = {
  spotify: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02z"/>
    </svg>
  ),
  apple: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M23.994 6.124a8.23 8.23 0 00-2.223-5.879A8.23 8.23 0 0015.892-.001a8.23 8.23 0 00-7.223 4.335 8.23 8.23 0 00-2.223 5.879A8.23 8.23 0 007.669 12a8.23 8.23 0 005.879 2.223A8.23 8.23 0 0021.771 10a8.23 8.23 0 002.223-3.876z"/>
    </svg>
  ),
  youtube: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z"/>
    </svg>
  ),
};

export function ReleaseCard({ release, featured = false }: ReleaseCardProps) {
  const t = useTranslations("music");
  const [isHovered, setIsHovered] = useState(false);

  const year = release.releaseDate
    ? new Date(release.releaseDate).getFullYear()
    : null;

  // Get available platforms
  const platforms = [
    { key: "spotify", url: release.spotifyUrl },
    { key: "apple", url: release.appleUrl },
    { key: "youtube", url: release.youtubeMusicUrl },
  ].filter((p) => p.url);

  // Determine badge
  const badge = release.isUpcoming
    ? t("upcoming")
    : release.isFeatured
    ? t("new")
    : null;

  return (
    <Link
      href={`/music/${release.slug}`}
      className={cn(
        "group relative block overflow-hidden bg-night",
        featured && "md:col-span-2"
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Cover Image */}
      <div className="relative aspect-square overflow-hidden">
        {release.coverUrl ? (
          <Image
            src={release.coverUrl}
            alt={release.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-103"
            sizes={featured ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, 33vw"}
          />
        ) : (
          // Placeholder cover
          <div className="absolute inset-0 bg-ink flex items-center justify-center p-6 transition-transform duration-500 group-hover:scale-103">
            <span className="font-serif text-3xl md:text-4xl text-gold italic text-center leading-tight">
              {release.title}
            </span>
          </div>
        )}

        {/* Badge */}
        {badge && (
          <div className="absolute top-4 left-4 z-10">
            <MonoLabel className={release.isUpcoming ? "text-ember" : "text-gold"}>
              {badge}
            </MonoLabel>
          </div>
        )}

        {/* Platform Icons (hover reveal) */}
        {platforms.length > 0 && (
          <div
            className={cn(
              "absolute inset-0 bg-ink/80 flex items-center justify-center gap-4 transition-opacity duration-300",
              isHovered ? "opacity-100" : "opacity-0"
            )}
          >
            {platforms.map((platform) => (
              <div
                key={platform.key}
                className="text-gold hover:text-bone transition-colors"
              >
                {platformIcons[platform.key as keyof typeof platformIcons]}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4 md:p-6">
        <h3 className="font-serif text-xl md:text-2xl mb-1 group-hover:text-gold transition-colors">
          {release.title}
        </h3>
        {year && (
          <p className="text-ash text-sm">{year}</p>
        )}
      </div>
    </Link>
  );
}
