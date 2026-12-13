import { NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";

type Locale = "fr" | "ht" | "en" | "es";

// Country to locale mapping
const frenchSpeakingCountries = [
  "FR", "BE", "CH", "LU", "MC", "GP", "MQ", "GF", "RE", "YT", "PM", "BL", "MF",
  "SN", "CI", "CM", "CD", "BJ", "TG", "ML", "BF", "NE", "GA", "CG", "MG"
];

const englishSpeakingCountries = [
  "US", "GB", "IE", "AU", "NZ", "JM", "BS", "BB", "TT", "TC", "KY", "VG", "VI",
  "AG", "DM", "LC", "VC", "KN", "GD", "BZ", "GY", "BM", "ZA", "NG", "GH"
];

const spanishSpeakingCountries = [
  "ES", "MX", "DO", "CU", "PR", "CO", "VE", "AR", "CL", "PE", "EC", "BO", "PY",
  "UY", "GT", "HN", "SV", "NI", "CR", "PA", "GQ"
];

function detectLocaleFromCountry(country: string | null, region: string | null): Locale {
  if (!country) return "fr";

  // Haiti → French (but show Kreyòl banner)
  if (country === "HT") return "fr";

  // Canada: Quebec → French, others → English
  if (country === "CA") {
    return region === "QC" ? "fr" : "en";
  }

  // Check country mappings
  if (frenchSpeakingCountries.includes(country)) return "fr";
  if (englishSpeakingCountries.includes(country)) return "en";
  if (spanishSpeakingCountries.includes(country)) return "es";

  // Default
  return "fr";
}

function detectLocaleFromAcceptLanguage(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return "fr";

  const languages = acceptLanguage
    .split(",")
    .map((lang) => lang.split(";")[0].trim().toLowerCase());

  for (const lang of languages) {
    if (lang.startsWith("fr")) return "fr";
    if (lang.startsWith("ht")) return "ht";
    if (lang.startsWith("en")) return "en";
    if (lang.startsWith("es")) return "es";
  }

  return "fr";
}

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Check if pathname already has a locale
  const pathnameHasLocale = routing.locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) {
    return NextResponse.next();
  }

  // Detect locale
  let locale: Locale;

  // 1. Check cookie
  const cookieLocale = request.cookies.get("NEXT_LOCALE")?.value as Locale | undefined;
  if (cookieLocale && routing.locales.includes(cookieLocale)) {
    locale = cookieLocale;
  } else {
    // 2. Check Vercel geo headers
    const country = request.headers.get("x-vercel-ip-country");
    const region = request.headers.get("x-vercel-ip-country-region");

    if (country) {
      locale = detectLocaleFromCountry(country, region);
    } else {
      // 3. Fall back to Accept-Language
      const acceptLanguage = request.headers.get("accept-language");
      locale = detectLocaleFromAcceptLanguage(acceptLanguage);
    }
  }

  // Redirect to locale-prefixed path
  const redirectUrl = new URL(`/${locale}${pathname}`, request.url);
  redirectUrl.search = request.nextUrl.search;

  return NextResponse.redirect(redirectUrl, { status: 307 });
}

export const config = {
  matcher: [
    // Match all pathnames except:
    // - /api (API routes)
    // - /_next (Next.js internals)
    // - /admin (admin routes)
    // - /media (media files)
    // - Static files (images, fonts, etc.)
    "/((?!api|_next|admin|media|.*\\..*).*)",
  ],
};
