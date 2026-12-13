import { notFound } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { FadeUp } from "@/components/ui/FadeUp";
import { Link } from "@/i18n/routing";
import { getReleases, getReleaseBySlug } from "@/lib/queries";
import { FeaturedVideoClient } from "@/components/home/FeaturedVideo";
import { getMusicRecordingSchema } from "@/lib/json-ld";

export const revalidate = 3600;
export const dynamicParams = true; // Allow dynamic params at runtime

export async function generateStaticParams() {
  try {
    const releases = await getReleases();
    const locales = ["fr", "ht", "en", "es"];

    // Generate params for all slugs × locales
    const params = locales.flatMap((locale) =>
      releases.map((release) => ({
        locale,
        slug: release.slug,
      }))
    );

    return params;
  } catch (error) {
    // If DB not available during build, return empty array
    // Pages will be generated on-demand
    console.warn("Could not generate static params for music pages:", error);
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { slug, locale } = await params;
  const release = await getReleaseBySlug(slug);

  if (!release) {
    return {
      title: "Release Not Found",
    };
  }

  const descriptions = release.description as Record<string, string> | null;
  const description =
    descriptions?.[locale] ||
    descriptions?.fr ||
    `Listen to ${release.title} by Guy Tyson on all streaming platforms.`;

  return {
    title: release.title,
    description,
    openGraph: {
      title: `${release.title} — Guy Tyson`,
      description,
      images: release.coverUrl
        ? [{ url: release.coverUrl, width: 1200, height: 1200 }]
        : [
            {
              url: `/api/og?title=${encodeURIComponent(release.title)}`,
              width: 1200,
              height: 630,
            },
          ],
    },
  };
}

export default async function ReleasePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const t = useTranslations("music");
  
  const release = await getReleaseBySlug(slug);

  if (!release) {
    notFound();
  }

  // Get all releases for prev/next navigation
  const allReleases = await getReleases();
  const currentIndex = allReleases.findIndex((r) => r.id === release.id);
  const prevRelease = currentIndex > 0 ? allReleases[currentIndex - 1] : null;
  const nextRelease = currentIndex < allReleases.length - 1 ? allReleases[currentIndex + 1] : null;

  // Get localized description
  const descriptions = release.description as Record<string, string> | null;
  const description = descriptions?.[locale] || descriptions?.fr || null;

  // Format release date
  const releaseDate = release.releaseDate
    ? new Date(release.releaseDate).toLocaleDateString(locale, {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : t("dateTba");

  // Get credits
  const credits = release.credits as Record<string, string> | null;

  // Get available platforms
  const platforms = [
    { key: "spotify", label: "Spotify", url: release.spotifyUrl },
    { key: "apple", label: "Apple Music", url: release.appleUrl },
    { key: "youtube", label: "YouTube Music", url: release.youtubeMusicUrl },
    { key: "deezer", label: "Deezer", url: release.deezerUrl },
    { key: "tidal", label: "TIDAL", url: release.tidalUrl },
    { key: "amazon", label: "Amazon Music", url: release.amazonUrl },
    { key: "soundcloud", label: "SoundCloud", url: release.soundcloudUrl },
    { key: "audiomack", label: "Audiomack", url: release.audiomackUrl },
  ].filter((p) => p.url);

  const musicRecordingSchema = getMusicRecordingSchema({
    title: release.title,
    slug: release.slug,
    releaseDate: release.releaseDate ? new Date(release.releaseDate) : null,
    coverUrl: release.coverUrl,
    spotifyUrl: release.spotifyUrl,
    appleUrl: release.appleUrl,
    youtubeUrl: release.youtubeMusicUrl,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(musicRecordingSchema) }}
      />
      <div className="min-h-screen py-24 md:py-32 px-4 md:px-6 lg:px-12">
      <div className="max-w-[1440px] mx-auto">
        {/* Back Link */}
        <FadeUp>
          <Link
            href="/music"
            className="inline-flex items-center gap-2 text-ash hover:text-gold transition-colors mb-12"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            {t("back")}
          </Link>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 mb-16">
          {/* Cover */}
          <FadeUp>
            <div className="relative aspect-square max-w-lg mx-auto md:mx-0">
              {release.coverUrl ? (
                <Image
                  src={release.coverUrl}
                  alt={release.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              ) : (
                // Placeholder SVG
                <div className="absolute inset-0 bg-ink flex items-center justify-center p-12">
                  <span className="font-serif text-5xl md:text-6xl text-gold italic text-center leading-tight">
                    {release.title}
                  </span>
                </div>
              )}
            </div>
          </FadeUp>

          {/* Info */}
          <FadeUp delay={0.1} className="space-y-8">
            <div>
              <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl mb-4">
                {release.title}
              </h1>
              <div className="flex items-center gap-4 mb-2">
                <MonoLabel>{t("releasedOn")}</MonoLabel>
                <span className="text-ash">{releaseDate}</span>
              </div>
              {release.type && (
                <p className="text-ash capitalize">{release.type}</p>
              )}
            </div>

            {/* Description */}
            {description && (
              <div>
                <p className="text-lg leading-relaxed">{description}</p>
              </div>
            )}

            {/* Credits */}
            {credits && Object.keys(credits).length > 0 && (
              <div>
                <MonoLabel className="mb-3">{t("credits")}</MonoLabel>
                <dl className="space-y-1 text-sm">
                  {Object.entries(credits).map(([role, name]) => (
                    <div key={role} className="flex gap-2">
                      <dt className="text-ash capitalize">{role}:</dt>
                      <dd className="text-bone">{name as string}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {/* Platform Buttons */}
            {platforms.length > 0 && (
              <div className="flex flex-wrap gap-3">
                {platforms.map((platform) => (
                  <Button
                    key={platform.key}
                    as="a"
                    href={platform.url!}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="ghost"
                  >
                    {platform.label}
                  </Button>
                ))}
              </div>
            )}

            {/* Pre-save button */}
            {release.presaveUrl && (
              <Button
                as="a"
                href={release.presaveUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
              >
                Pre-save
              </Button>
            )}
          </FadeUp>
        </div>

        {/* YouTube Embed */}
        {release.youtubeId && (
          <FadeUp delay={0.2}>
            <div className="mb-16">
              <FeaturedVideoClient
                youtubeId={release.youtubeId}
                title={release.title}
              />
            </div>
          </FadeUp>
        )}

        {/* Prev/Next Navigation */}
        {(prevRelease || nextRelease) && (
          <FadeUp delay={0.3}>
            <div className="border-t border-smoke pt-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Previous */}
                {prevRelease ? (
                  <Link
                    href={`/music/${prevRelease.slug}`}
                    className="group flex items-center gap-4 hover:text-gold transition-colors"
                  >
                    <div className="flex-shrink-0">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <MonoLabel className="mb-1">Previous</MonoLabel>
                      <p className="font-serif text-xl md:text-2xl truncate">
                        {prevRelease.title}
                      </p>
                    </div>
                  </Link>
                ) : (
                  <div />
                )}

                {/* Next */}
                {nextRelease && (
                  <Link
                    href={`/music/${nextRelease.slug}`}
                    className="group flex items-center gap-4 hover:text-gold transition-colors md:justify-end md:text-right"
                  >
                    <div className="flex-1 min-w-0 md:order-1">
                      <MonoLabel className="mb-1">Next</MonoLabel>
                      <p className="font-serif text-xl md:text-2xl truncate">
                        {nextRelease.title}
                      </p>
                    </div>
                    <div className="flex-shrink-0 md:order-2">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </Link>
                )}
              </div>
            </div>
          </FadeUp>
        )}
      </div>
    </div>
    </>
  );
}
