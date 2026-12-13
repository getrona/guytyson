"use client";

import { useTranslations, useLocale } from "next-intl";
import { streamingPlatforms, socialLinks, contactInfo } from "@/config/links";

const streamingIcons = {
  spotify: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
    </svg>
  ),
  apple: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
      <path d="M23.994 6.124a8.23 8.23 0 00-2.223-5.879A8.23 8.23 0 0015.892-.001a8.23 8.23 0 00-7.223 4.335 8.23 8.23 0 00-2.223 5.879A8.23 8.23 0 007.669 12a8.23 8.23 0 005.879 2.223A8.23 8.23 0 0021.771 10a8.23 8.23 0 002.223-3.876zM12 19.001c-3.314 0-6-2.686-6-6s2.686-6 6-6 6 2.686 6 6-2.686 6-6 6z"/>
    </svg>
  ),
  youtube: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  ),
  deezer: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
      <path d="M18.81 4.16v3.03h5.19V4.16h-5.19zm0 4.08v3.03h5.19V8.24h-5.19zm0 4.08v3.03h5.19v-3.03h-5.19zm0 4.08v3.44h5.19v-3.44h-5.19zM12.68 12.32v3.03h5.19v-3.03h-5.19zm0 4.08v3.44h5.19v-3.44h-5.19zM6.56 16.4v3.44h5.19V16.4H6.56zM.44 16.4v3.44h5.19V16.4H.44z"/>
    </svg>
  ),
  tidal: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
      <path d="M12.012 3.992L8.008 7.996 4.004 3.992 0 7.996 4.004 12l4.004-4.004L12.012 12l-4.004 4.004 4.004 4.004 4.004-4.004L20.02 20.008 24.024 16.004 20.02 12l-4.004 4.004-4.004-4.004 4.004-4.004-4.004-4.004z"/>
    </svg>
  ),
  amazon: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
      <path d="M.045 18.02c.072-.116.187-.124.348-.022 3.636 2.11 7.594 3.166 11.87 3.166 2.852 0 5.668-.533 8.447-1.595l.315-.14c.138-.06.234-.1.293-.13.226-.088.39-.046.525.13.12.174.09.336-.12.48-.256.19-.6.41-1.006.654-1.244.743-2.64 1.316-4.185 1.726-1.53.406-3.045.61-4.516.61-2.265 0-4.482-.404-6.654-1.21C3.133 21.21 1.49 20.405.167 19.4c-.12-.094-.196-.198-.232-.312-.035-.116-.025-.197.03-.245.016-.013.038-.022.065-.028z"/>
    </svg>
  ),
  soundcloud: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
      <path d="M1.175 12.225c-.051 0-.094.046-.101.1l-.233 2.154.233 2.105c.007.058.05.098.101.098.05 0 .09-.04.099-.098l.255-2.105-.27-2.154c0-.057-.045-.1-.09-.1m-.899.828c-.06 0-.091.037-.104.094L0 14.479l.165 1.308c0 .055.045.094.09.094s.089-.045.104-.104l.21-1.319-.21-1.334c0-.061-.044-.09-.09-.09m1.83-1.229c-.061 0-.12.045-.12.104l-.21 2.563.225 2.458c0 .06.045.12.119.12.061 0 .105-.061.121-.12l.254-2.474-.254-2.548c-.016-.06-.061-.12-.121-.12h0z"/>
    </svg>
  ),
  audiomack: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.892 17.845c-.345.287-.862.287-1.207 0l-4.685-3.904-4.685 3.904c-.345.287-.862.287-1.207 0-.345-.287-.345-.746 0-1.033l5.289-4.408c.345-.287.862-.287 1.207 0l5.288 4.408c.345.287.345.746 0 1.033z"/>
    </svg>
  ),
};

export function Footer() {
  const t = useTranslations("footer");
  const locale = useLocale();
  const currentYear = 2024;

  return (
    <footer className="bg-night border-t border-smoke mt-24 md:mt-32">
      <div className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-12 py-16 md:py-20">
        {/* Streaming platforms */}
        <div className="mb-12">
          <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-ash mb-6">
            {t("streamOn") || "Listen on"}
          </h3>
          <div className="flex flex-wrap gap-6 md:gap-8">
            {Object.entries(streamingPlatforms).map(([platform, url]) => (
              <a
                key={platform}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ash hover:text-gold transition-colors"
                aria-label={platform}
              >
                {streamingIcons[platform as keyof typeof streamingIcons]}
              </a>
            ))}
          </div>
        </div>

        {/* Links */}
        <div className="mb-8 pb-8 border-b border-smoke">
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
            <a
              href={`/${locale}/music`}
              className="text-bone hover:text-gold transition-colors"
            >
              {t("music")}
            </a>
            <a
              href={`/${locale}/shows`}
              className="text-bone hover:text-gold transition-colors"
            >
              {t("shows")}
            </a>
            <a
              href={`/${locale}/about`}
              className="text-bone hover:text-gold transition-colors"
            >
              {t("about")}
            </a>
            <a
              href={`/${locale}/booking`}
              className="text-bone hover:text-gold transition-colors"
            >
              {t("booking")}
            </a>
            <a
              href={`/${locale}/press`}
              className="text-bone hover:text-gold transition-colors"
            >
              {t("press")}
            </a>
          </div>
        </div>

        {/* Contact and social */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-8 border-b border-smoke">
          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-ash mb-3">
              {t("bookingEmail")}
            </h3>
            <a
              href={`mailto:${contactInfo.bookingEmail}`}
              className="text-bone hover:text-gold transition-colors"
            >
              {contactInfo.bookingEmail}
            </a>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-ash mb-3">
              {t("follow")}
            </h3>
            <div className="flex gap-4">
              {Object.entries(socialLinks).map(([platform, url]) => (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-bone hover:text-gold transition-colors capitalize text-sm"
                >
                  {platform}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-ash">
            © {currentYear} Guy Tyson. {t("rights")}
          </p>
          <p className="font-mono text-xs text-ash">
            Compas · Compas Love · Haiti
          </p>
        </div>
      </div>
    </footer>
  );
}
