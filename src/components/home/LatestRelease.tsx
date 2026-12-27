import { useTranslations } from "next-intl";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { FadeUp } from "@/components/ui/FadeUp";
import { getLatestRelease } from "@/lib/queries";
import { streamingPlatforms } from "@/config/links";

export async function LatestRelease() {
  const t = useTranslations("home");
  let latestRelease = null;
  
  try {
    latestRelease = await getLatestRelease();
  } catch (error) {
    console.error("Failed to fetch latest release:", error);
    // Will return null and component won't render
  }

  if (!latestRelease) {
    return null;
  }

  // Format release date
  const releaseDate = latestRelease.releaseDate
    ? new Date(latestRelease.releaseDate).toLocaleDateString("fr-FR", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  // Get available streaming platforms for this release
  const platforms = [
    { key: "spotify", url: latestRelease.spotifyUrl, label: "Spotify" },
    { key: "apple", url: latestRelease.appleUrl, label: "Apple Music" },
    { key: "youtube", url: latestRelease.youtubeMusicUrl, label: "YouTube Music" },
    { key: "deezer", url: latestRelease.deezerUrl, label: "Deezer" },
    { key: "tidal", url: latestRelease.tidalUrl, label: "TIDAL" },
    { key: "amazon", url: latestRelease.amazonUrl, label: "Amazon Music" },
  ].filter((p) => p.url);

  return (
    <section className="py-16 md:py-24 px-4 md:px-6 lg:px-12">
      <div className="max-w-[1440px] mx-auto">
        <FadeUp>
          <MonoLabel className="mb-8 md:mb-12">{t("latestTitle")}</MonoLabel>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Cover Image */}
          <FadeUp delay={0.1}>
            <div className="relative aspect-square w-full max-w-md mx-auto md:mx-0">
              {latestRelease.coverUrl ? (
                <Image
                  src={latestRelease.coverUrl}
                  alt={latestRelease.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              ) : (
                // Placeholder cover
                <div className="absolute inset-0 bg-night flex items-center justify-center border border-smoke">
                  <span className="font-serif text-4xl md:text-6xl text-gold italic text-center px-8">
                    {latestRelease.title}
                  </span>
                </div>
              )}
            </div>
          </FadeUp>

          {/* Release Info */}
          <FadeUp delay={0.2} className="space-y-6">
            <div>
              <h2 className="font-serif text-4xl md:text-6xl mb-4">
                {latestRelease.title}
              </h2>
              {releaseDate && (
                <p className="text-ash text-lg">{releaseDate}</p>
              )}
            </div>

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
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
