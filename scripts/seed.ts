import { config } from "dotenv";
config({ path: ".env.local" });

import { db } from "../src/db";
import { releases, shows } from "../src/db/schema";
import { eq } from "drizzle-orm";

async function seed() {
  console.log("🌱 Seeding database...");

  // Seed releases (idempotent on slug)
  const releasesData = [
    {
      slug: "my-baby-man",
      title: "My Baby Man",
      type: "single" as const,
      releaseDate: null,
      isUpcoming: true,
      isFeatured: true,
      youtubeId: null,
      sortOrder: 100,
    },
    {
      slug: "map-deplimen-w",
      title: "MAP DEPLIMEN'W",
      type: "single" as const,
      releaseDate: "2026-11-27",
      isUpcoming: false,
      isFeatured: true,
      youtubeId: null,
      sortOrder: 90,
    },
    {
      slug: "bra-ouve",
      title: "Bra ouvè",
      type: "single" as const,
      releaseDate: "2023-03-07",
      isUpcoming: false,
      isFeatured: false,
      youtubeId: null,
      sortOrder: 80,
    },
    {
      slug: "gade-pa-boule-je",
      title: "Gade pa boule je",
      type: "single" as const,
      releaseDate: "2020-03-07",
      isUpcoming: false,
      isFeatured: false,
      youtubeId: null,
      sortOrder: 70,
    },
    {
      slug: "lanmou-fem-san-wont",
      title: "Lanmou fèm san wont",
      type: "single" as const,
      releaseDate: "2017-10-03",
      isUpcoming: false,
      isFeatured: false,
      youtubeId: "4tdHjr_JbQQ",
      sortOrder: 60,
    },
    {
      slug: "nwel-gou-fyel",
      title: "Nwèl gou fyèl",
      type: "single" as const,
      releaseDate: "2016-12-17",
      isUpcoming: false,
      isFeatured: false,
      youtubeId: null,
      sortOrder: 50,
    },
    {
      slug: "nan-lari-a",
      title: "Nan lari a",
      type: "single" as const,
      releaseDate: "2013-09-23",
      isUpcoming: false,
      isFeatured: false,
      youtubeId: null,
      sortOrder: 40,
    },
    {
      slug: "hero-adaptation",
      title: "Hero (Kreyòl / English)",
      type: "cover" as const,
      releaseDate: null,
      isUpcoming: false,
      isFeatured: false,
      youtubeId: null,
      sortOrder: 30,
    },
  ];

  for (const release of releasesData) {
    // Check if release exists
    const existing = await db
      .select()
      .from(releases)
      .where(eq(releases.slug, release.slug))
      .limit(1);

    if (existing.length === 0) {
      await db.insert(releases).values(release);
      console.log(`✓ Inserted release: ${release.title}`);
    } else {
      console.log(`⊘ Release already exists: ${release.title}`);
    }
  }

  // Seed sample shows (future dates, unpublished)
  // Calculate dates 30, 60, 90 days from now
  const today = new Date();
  const date30 = new Date(today);
  date30.setDate(today.getDate() + 30);
  const date60 = new Date(today);
  date60.setDate(today.getDate() + 60);
  const date90 = new Date(today);
  date90.setDate(today.getDate() + 90);

  const showsData = [
    {
      startsAt: date30,
      venue: "Ball & Chain",
      city: "Miami",
      country: "US",
      ticketUrl: null,
      status: "on_sale" as const,
      isPublished: false,
    },
    {
      startsAt: date60,
      venue: "SOB's",
      city: "Brooklyn",
      country: "US",
      ticketUrl: null,
      status: "on_sale" as const,
      isPublished: false,
    },
    {
      startsAt: date90,
      venue: "Club Soda",
      city: "Montréal",
      country: "CA",
      ticketUrl: null,
      status: "on_sale" as const,
      isPublished: false,
    },
  ];

  // Check if shows already exist (by venue + date to avoid duplicates on re-seed)
  for (const show of showsData) {
    const existing = await db
      .select()
      .from(shows)
      .where(eq(shows.venue, show.venue))
      .limit(1);

    if (existing.length === 0) {
      await db.insert(shows).values(show);
      console.log(`✓ Inserted show: ${show.venue}, ${show.city}`);
    } else {
      console.log(`⊘ Show already exists: ${show.venue}, ${show.city}`);
    }
  }

  console.log("✅ Database seeded successfully!");
}

seed()
  .catch((error) => {
    console.error("❌ Seed failed:", error);
    process.exit(1);
  })
  .finally(() => {
    process.exit(0);
  });
