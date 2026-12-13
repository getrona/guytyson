import { streamingPlatforms, socialLinks } from "@/config/links";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://guytyson.com";

export function getPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Person", "MusicGroup"],
    name: "Guy Tyson",
    alternateName: "Ogustave Guy Whatson",
    birthDate: "1987-04-12",
    birthPlace: {
      "@type": "Place",
      name: "Saint-Michel-de-l'Attalaye",
      address: {
        "@type": "PostalAddress",
        addressCountry: "HT",
      },
    },
    genre: "Compas",
    description:
      "Haitian singer, songwriter, producer and guitarist. Devoted to compas love.",
    url: BASE_URL,
    sameAs: [
      socialLinks.instagram,
      socialLinks.facebook,
      socialLinks.youtube,
      socialLinks.tiktok,
      streamingPlatforms.spotify,
      streamingPlatforms.apple,
      streamingPlatforms.youtube,
    ].filter(Boolean),
  };
}

export function getMusicRecordingSchema(release: {
  title: string;
  slug: string;
  releaseDate: Date | null;
  coverUrl: string | null;
  spotifyUrl: string | null;
  appleUrl: string | null;
  youtubeUrl: string | null;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "MusicRecording",
    name: release.title,
    byArtist: {
      "@type": "Person",
      name: "Guy Tyson",
    },
    datePublished: release.releaseDate?.toISOString().split("T")[0],
    genre: "Compas",
    url: `${BASE_URL}/fr/music/${release.slug}`,
    ...(release.coverUrl && {
      image: release.coverUrl,
    }),
    ...(release.spotifyUrl && {
      sameAs: [
        release.spotifyUrl,
        release.appleUrl,
        release.youtubeUrl,
      ].filter(Boolean),
    }),
  };
}

export function getMusicEventSchema(show: {
  id: number;
  eventDate: Date;
  venue: string;
  city: string;
  country: string;
  ticketsUrl: string | null;
  status: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "MusicEvent",
    name: `Guy Tyson at ${show.venue}`,
    startDate: show.eventDate.toISOString(),
    eventStatus:
      show.status === "cancelled"
        ? "https://schema.org/EventCancelled"
        : show.status === "sold_out"
          ? "https://schema.org/EventSoldOut"
          : "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: show.venue,
      address: {
        "@type": "PostalAddress",
        addressLocality: show.city,
        addressCountry: show.country,
      },
    },
    performer: {
      "@type": "Person",
      name: "Guy Tyson",
      url: BASE_URL,
    },
    ...(show.ticketsUrl && {
      offers: {
        "@type": "Offer",
        url: show.ticketsUrl,
        availability:
          show.status === "sold_out"
            ? "https://schema.org/SoldOut"
            : "https://schema.org/InStock",
      },
    }),
  };
}
