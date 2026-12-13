import { getTranslations } from "next-intl/server";
import { useTranslations } from "next-intl";
import { getUpcomingShows, getPastShows } from "@/lib/queries";
import { FadeUp } from "@/components/ui/FadeUp";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { Button } from "@/components/ui/Button";
import { ShowsList } from "@/components/shows/ShowsList";
import { PastShows } from "@/components/shows/PastShows";
import { DiasporaCities } from "@/components/shows/DiasporaCities";
import { getMusicEventSchema } from "@/lib/json-ld";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "shows" });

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

export default async function ShowsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  await params;
  const t = useTranslations("shows");
  const tNav = useTranslations("nav");

  let upcomingShows: Awaited<ReturnType<typeof getUpcomingShows>> = [];
  let pastShows: Awaited<ReturnType<typeof getPastShows>> = [];

  try {
    [upcomingShows, pastShows] = await Promise.all([
      getUpcomingShows(),
      getPastShows(),
    ]);
  } catch (error) {
    console.error("Failed to fetch shows:", error);
  }

  const hasUpcoming = upcomingShows.length > 0;

  return (
    <>
      {/* JSON-LD for each upcoming show */}
      {upcomingShows.map((show) => (
        <script
          key={show.id}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              getMusicEventSchema({
                id: Number(show.id),
                eventDate: show.startsAt,
                venue: show.venue,
                city: show.city,
                country: show.country,
                ticketsUrl: show.ticketUrl,
                status: show.status,
              })
            ),
          }}
        />
      ))}

      <div className="min-h-screen py-24 md:py-32 px-4 md:px-6 lg:px-12">
        <div className="max-w-[1440px] mx-auto">
          {/* Header */}
          <FadeUp>
            <div className="text-center mb-16 md:mb-24">
              <MonoLabel className="text-gold mb-4">{tNav("shows")}</MonoLabel>
              <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl">
                {t("title")}
              </h1>
            </div>
          </FadeUp>

          {/* Upcoming shows */}
          <FadeUp delay={0.1}>
            <div className="mb-16 md:mb-24">
              <h2 className="font-serif text-3xl md:text-4xl mb-8">
                {t("upcoming")}
              </h2>

              {hasUpcoming ? (
                <ShowsList shows={upcomingShows} />
              ) : (
                <div className="text-center py-16 px-4 bg-night/50 border border-smoke">
                  <p className="text-xl md:text-2xl text-bone/80 mb-6 max-w-2xl mx-auto">
                    {t("none")}
                  </p>
                  <Button as="a" href={`/booking`} variant="primary">
                    {t("bookNow") || "Réserver"}
                  </Button>
                </div>
              )}
            </div>
          </FadeUp>

          {/* Past shows */}
          {pastShows.length > 0 && (
            <FadeUp delay={0.2}>
              <div className="mb-16 md:mb-24">
                <PastShows shows={pastShows} />
              </div>
            </FadeUp>
          )}

          {/* Diaspora cities */}
          <FadeUp delay={0.3}>
            <div className="border-t border-smoke pt-16 md:pt-24">
              <h2 className="font-serif text-3xl md:text-5xl text-center mb-12">
                {t("citiesTitle")}
              </h2>
              <DiasporaCities />
            </div>
          </FadeUp>
        </div>
      </div>
    </>
  );
}
