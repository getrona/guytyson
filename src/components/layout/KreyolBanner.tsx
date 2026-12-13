"use client";

import { useState, useEffect } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export function KreyolBanner() {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("htBanner");
  const [isVisible, setIsVisible] = useState(false);
  const [isHaitian, setIsHaitian] = useState(false);

  useEffect(() => {
    // Check if banner was dismissed
    const dismissed = document.cookie
      .split("; ")
      .find((row) => row.startsWith("ht_banner="))
      ?.split("=")[1];

    if (dismissed === "dismissed") {
      return;
    }

    // Check if user is from Haiti or has ht language preference
    const isFromHaiti =
      document.cookie
        .split("; ")
        .find((row) => row.startsWith("x-vercel-ip-country="))
        ?.split("=")[1] === "HT";

    const hasHtLanguage =
      navigator.language?.toLowerCase().startsWith("ht") ||
      navigator.languages?.some((lang) => lang.toLowerCase().startsWith("ht"));

    setIsHaitian(isFromHaiti || hasHtLanguage);

    // Only show if user is Haitian and not on /ht locale
    if ((isFromHaiti || hasHtLanguage) && locale !== "ht") {
      setIsVisible(true);
    }
  }, [locale]);

  const switchToKreyol = () => {
    document.cookie = `NEXT_LOCALE=ht; path=/; max-age=31536000; SameSite=Lax`;
    window.location.href = `/ht${pathname}`;
  };

  const dismiss = () => {
    document.cookie = `ht_banner=dismissed; path=/; max-age=31536000; SameSite=Lax`;
    setIsVisible(false);
  };

  if (!isVisible || !isHaitian) {
    return null;
  }

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] bg-gold text-ink">
      <div className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-12">
        <div className="flex items-center justify-between py-3 gap-4">
          <p className="text-sm font-medium">{t("question")}</p>
          <div className="flex items-center gap-3">
            <button
              onClick={switchToKreyol}
              className={cn(
                "px-4 py-1.5 text-sm font-medium bg-ink text-gold",
                "hover:bg-ink/90 transition-colors"
              )}
            >
              {t("yes")}
            </button>
            <button
              onClick={dismiss}
              className="text-sm font-medium hover:underline"
            >
              {t("no")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
