import { Hero } from "@/components/home/Hero";
import { LatestRelease } from "@/components/home/LatestRelease";
import { StreamingBar } from "@/components/home/StreamingBar";
import { FeaturedVideoSection } from "@/components/home/FeaturedVideoSection";
import { JourneyTeaser } from "@/components/home/JourneyTeaser";
import { BookingCTA } from "@/components/home/BookingCTA";
import { Newsletter } from "@/components/home/Newsletter";
import { getTranslations } from "next-intl/server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  return {
    title: t("siteTitle"),
    description: t("siteDescription"),
    openGraph: {
      title: "My Baby Man — New single",
      description: t("siteDescription"),
      images: [
        {
          url: `/api/og?title=${encodeURIComponent("My Baby Man")}&subtitle=${encodeURIComponent("New single")}`,
          width: 1200,
          height: 630,
          alt: "Guy Tyson — My Baby Man",
        },
      ],
    },
    twitter: {
      title: "My Baby Man — New single",
      description: t("siteDescription"),
      images: [`/api/og?title=${encodeURIComponent("My Baby Man")}&subtitle=${encodeURIComponent("New single")}`],
    },
  };
}

export default function Home() {
  return (
    <div>
      <Hero />
      <LatestRelease />
      <StreamingBar />
      <FeaturedVideoSection />
      <JourneyTeaser />
      <BookingCTA />
      <Newsletter />
    </div>
  );
}
