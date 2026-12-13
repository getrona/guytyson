import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { KreyolBanner } from "@/components/layout/KreyolBanner";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { getPersonSchema } from "@/lib/json-ld";

// Make this route dynamic since we use cookies in client components
export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  
  // Validate locale
  if (!routing.locales.includes(locale as any)) {
    return {};
  }
  
  const t = await getTranslations({ locale, namespace: "meta" });

  // Create alternate language URLs
  const languages: Record<string, string> = {};
  routing.locales.forEach((loc) => {
    languages[loc] = `/${loc}`;
  });

  return {
    title: {
      template: "%s — Guy Tyson",
      default: t("siteTitle"),
    },
    description: t("siteDescription"),
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL || "https://guytyson.com"
    ),
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ...languages,
        "x-default": "/fr",
      },
    },
    openGraph: {
      type: "website",
      locale: locale,
      siteName: "Guy Tyson",
    },
    twitter: {
      card: "summary_large_image",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  // Await params first
  const resolvedParams = await params;
  const locale = resolvedParams.locale;

  // Ensure that the incoming `locale` is valid
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  // Providing all messages to the client side
  const messages = await getMessages({ locale });
  const personSchema = getPersonSchema();

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-ink text-bone">
        <NextIntlClientProvider messages={messages} locale={locale}>
          <a href="#main-content" className="skip-to-content">
            Skip to content
          </a>
          <div className="grain-overlay" aria-hidden="true" />
          <KreyolBanner />
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <Analytics />
          <SpeedInsights />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
