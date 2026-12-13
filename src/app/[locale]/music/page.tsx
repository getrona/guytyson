import { getTranslations } from "next-intl/server";
import { useTranslations } from "next-intl";
import { FadeUp, FadeUpStagger } from "@/components/ui/FadeUp";
import { ReleaseCard } from "@/components/music/ReleaseCard";
import { getReleases } from "@/lib/queries";

export const revalidate = 3600; // Revalidate every hour

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "music" });

  return {
    title: t("title"),
    openGraph: {
      title: `${t("title")} — Guy Tyson`,
      images: [
        {
          url: `/api/og?title=${encodeURIComponent(t("title"))}`,
          width: 1200,
          height: 630,
        },
      ],
    },
  };
}

export default async function MusicPage() {
  const t = useTranslations("music");
  const releases = await getReleases();

  // Find the upcoming release to feature it first
  const upcomingRelease = releases.find((r) => r.isUpcoming);
  const otherReleases = releases.filter((r) => !r.isUpcoming);

  return (
    <div className="min-h-screen py-24 md:py-32 px-4 md:px-6 lg:px-12">
      <div className="max-w-[1440px] mx-auto">
        {/* Editorial Header */}
        <FadeUp>
          <div className="mb-16 md:mb-24 text-center max-w-3xl mx-auto">
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl mb-6">
              {t("title")}
            </h1>
            <p className="text-xl md:text-2xl text-ash">
              {t("subtitle")}
            </p>
          </div>
        </FadeUp>

        {/* Release Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Featured upcoming release first (spans 2 columns on desktop) */}
          {upcomingRelease && (
            <FadeUp key={upcomingRelease.id}>
              <ReleaseCard release={upcomingRelease} featured />
            </FadeUp>
          )}

          {/* Other releases */}
          <FadeUpStagger staggerDelay={0.05}>
            {otherReleases.map((release) => (
              <div key={release.id}>
                <ReleaseCard release={release} />
              </div>
            ))}
          </FadeUpStagger>
        </div>
      </div>
    </div>
  );
}
