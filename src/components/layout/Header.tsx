"use client";

import { useState, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import { cn } from "@/lib/utils";

const localeLabels: Record<string, string> = {
  fr: "FR",
  ht: "KREYÒL",
  en: "EN",
  es: "ES",
};

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: t("music"), href: "/music" },
    { label: t("shows"), href: "/shows" },
    { label: t("about"), href: "/about" },
    { label: t("booking"), href: "/booking" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const switchLocale = (newLocale: string) => {
    // Set cookie and reload to new locale path
    document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=31536000; SameSite=Lax`;
    window.location.href = `/${newLocale}${pathname}`;
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled ? "bg-ink/80 backdrop-blur-md" : "bg-transparent"
        )}
      >
        <div className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-12">
          <div className="flex items-center justify-between h-20 md:h-24">
            {/* Wordmark */}
            <Link
              href="/"
              className="font-mono text-xs md:text-sm font-medium tracking-[0.12em] text-bone hover:text-gold transition-colors"
            >
              GUY TYSON
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-bone hover:text-gold transition-colors"
                >
                  {link.label}
                </Link>
              ))}

              {/* Language switcher */}
              <div className="ml-4 pl-4 border-l border-smoke">
                <div className="flex items-center gap-3">
                  {Object.entries(localeLabels).map(([loc, label]) => (
                    <button
                      key={loc}
                      onClick={() => switchLocale(loc)}
                      className={cn(
                        "text-xs font-mono tracking-wider transition-colors min-h-[44px] px-2",
                        locale === loc
                          ? "text-gold"
                          : "text-ash hover:text-bone"
                      )}
                      aria-label={`Switch to ${label}`}
                      aria-current={locale === loc ? "true" : undefined}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden relative min-w-[44px] min-h-[44px] flex flex-col items-center justify-center gap-1.5"
              aria-label={isMobileMenuOpen ? t("close") : t("menu")}
              aria-expanded={isMobileMenuOpen}
            >
              <span
                className={cn(
                  "w-6 h-[2px] bg-bone transition-all",
                  isMobileMenuOpen && "rotate-45 translate-y-2"
                )}
              />
              <span
                className={cn(
                  "w-6 h-[2px] bg-bone transition-all",
                  isMobileMenuOpen && "opacity-0"
                )}
              />
              <span
                className={cn(
                  "w-6 h-[2px] bg-bone transition-all",
                  isMobileMenuOpen && "-rotate-45 -translate-y-2"
                )}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-ink md:hidden">
          <nav className="flex flex-col items-center justify-center h-full gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-serif text-5xl text-bone hover:text-gold transition-colors"
              >
                {link.label}
              </Link>
            ))}

            {/* Mobile language switcher */}
            <div className="mt-8 flex gap-6">
              {Object.entries(localeLabels).map(([loc, label]) => (
                <button
                  key={loc}
                  onClick={() => switchLocale(loc)}
                  className={cn(
                    "text-sm font-mono tracking-wider min-h-[44px] px-3",
                    locale === loc ? "text-gold" : "text-ash"
                  )}
                  aria-label={`Switch to ${label}`}
                  aria-current={locale === loc ? "true" : undefined}
                >
                  {label}
                </button>
              ))}
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
