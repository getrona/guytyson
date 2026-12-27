import { useTranslations } from "next-intl";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { Link } from "@/i18n/routing";
import { HeroCountdown } from "./HeroCountdown";
import { HeroVideo } from "./HeroVideo";
import { getUpcomingRelease } from "@/lib/queries";
import { streamingPlatforms } from "@/config/links";

export async function Hero() {
  const t = useTranslations("hero");
  let upcomingRelease = null;
  
  try {
    upcomingRelease = await getUpcomingRelease();
  } catch (error) {
    console.error("Failed to fetch upcoming release:", error);
    // Continue without release data - hero will still show
  }

  const releaseDate = process.env.NEXT_PUBLIC_MY_BABY_MAN_RELEASE_DATE || null;
  const presaveUrl = process.env.NEXT_PUBLIC_PRESAVE_URL || null;

  // Check if release date has passed
  const hasReleased =
    releaseDate && new Date(releaseDate) <= new Date();

  // Always return the hero - don't depend on database
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with Ken Burns effect */}
      <HeroVideo />

      {/* Fallback static image (shown if video not available or reduced motion) */}
      <div className="absolute inset-0 motion-reduce:block">
        <div className="absolute inset-0 animate-ken-burns">
          <Image
            src="/media/hero-my-baby-man.jpeg"
            alt=""
            fill
            priority
            className="object-cover"
            sizes="100vw"
            quality={90}
          />
        </div>
      </div>

      {/* Dark gradient overlay for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 md:px-6 lg:px-12 py-24 text-center">
        {/* Eyebrow with pulsing dot */}
        <div className="flex items-center justify-center gap-2 mb-6 md:mb-8">
          <span
            className="w-2 h-2 rounded-full bg-ember animate-pulse"
            aria-hidden="true"
          />
          <MonoLabel className="text-ember">{t("eyebrow")}</MonoLabel>
        </div>

        {/* Title */}
        <h1 className="font-serif italic text-[clamp(3.5rem,15vw,10rem)] leading-[0.9] mb-4 md:mb-6 break-words">
          {t("title")}
        </h1>

        {/* Subline */}
        <p className="text-xl md:text-2xl text-ash mb-8 md:mb-12">
          Guy Tyson
        </p>

        {/* Countdown or "Out now" */}
        <div className="mb-8 md:mb-12 flex justify-center">
          <HeroCountdown releaseDate={releaseDate} />
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 md:mb-20">
          {/* Pre-save button (hidden if no presave URL or already released) */}
          {presaveUrl && !hasReleased && (
            <Button
              as="a"
              href={presaveUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
            >
              {t("presave")}
            </Button>
          )}

          {/* If released, show streaming buttons */}
          {hasReleased && upcomingRelease && (
            <div className="flex flex-wrap gap-3 justify-center">
              {upcomingRelease.spotifyUrl && (
                <Button
                  as="a"
                  href={upcomingRelease.spotifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                >
                  Spotify
                </Button>
              )}
              {upcomingRelease.appleUrl && (
                <Button
                  as="a"
                  href={upcomingRelease.appleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                >
                  Apple Music
                </Button>
              )}
              {upcomingRelease.youtubeMusicUrl && (
                <Button
                  as="a"
                  href={upcomingRelease.youtubeMusicUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                >
                  YouTube Music
                </Button>
              )}
            </div>
          )}

          {/* Listen to latest release */}
          <Button as={Link} href="/music/map-deplimen-w" variant="ghost">
            {t("listenLatest")}
          </Button>
        </div>

        {/* Scroll cue */}
        <div className="flex flex-col items-center gap-2 text-ash animate-bounce">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
          <span className="font-mono text-xs uppercase tracking-wider">
            Scroll
          </span>
        </div>
      </div>
    </section>
  );
}
