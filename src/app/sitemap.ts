import { MetadataRoute } from "next";
import { getReleases } from "@/lib/queries";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://guytyson.com";
const locales = ["fr", "ht", "en", "es"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let releases: Awaited<ReturnType<typeof getReleases>> = [];
  
  try {
    releases = await getReleases();
  } catch (error) {
    console.warn("Could not fetch releases for sitemap (DB not available):", error);
    // Return static pages only if DB is not available during build
  }

  // Static pages
  const staticPages = [
    "",
    "/music",
    "/about",
    "/shows",
    "/booking",
    "/press",
  ];

  // Generate entries for all static pages × locales
  const staticEntries: MetadataRoute.Sitemap = staticPages.flatMap((page) =>
    locales.map((locale) => ({
      url: `${BASE_URL}/${locale}${page}`,
      lastModified: new Date(),
      changeFrequency: page === "" ? ("daily" as const) : ("weekly" as const),
      priority: page === "" ? 1.0 : 0.8,
      alternates: {
        languages: Object.fromEntries(
          locales.map((loc) => [loc, `${BASE_URL}/${loc}${page}`])
        ),
      },
    }))
  );

  // Generate entries for all release pages × locales
  const releaseEntries: MetadataRoute.Sitemap = releases.flatMap((release) =>
    locales.map((locale) => ({
      url: `${BASE_URL}/${locale}/music/${release.slug}`,
      lastModified: release.releaseDate ? new Date(release.releaseDate) : new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
      alternates: {
        languages: Object.fromEntries(
          locales.map((loc) => [
            loc,
            `${BASE_URL}/${loc}/music/${release.slug}`,
          ])
        ),
      },
    }))
  );

  return [...staticEntries, ...releaseEntries];
}
