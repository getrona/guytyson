import { db } from "@/db";
import { releases, shows, type Release, type Show } from "@/db/schema";
import { eq, desc, asc, and, gte, lt, sql } from "drizzle-orm";

/**
 * Get all releases, ordered by sort_order descending (newest/featured first)
 */
export async function getReleases(): Promise<Release[]> {
  try {
    return await db.select().from(releases).orderBy(desc(releases.sortOrder));
  } catch (error) {
    console.error("Failed to fetch releases:", error);
    return [];
  }
}

/**
 * Get a single release by slug
 */
export async function getReleaseBySlug(slug: string): Promise<Release | null> {
  try {
    const result = await db
      .select()
      .from(releases)
      .where(eq(releases.slug, slug))
      .limit(1);

    return result[0] || null;
  } catch (error) {
    console.error(`Failed to fetch release ${slug}:`, error);
    return null;
  }
}

/**
 * Get featured releases (is_featured = true)
 */
export async function getFeaturedReleases(): Promise<Release[]> {
  try {
    return await db
      .select()
      .from(releases)
      .where(eq(releases.isFeatured, true))
      .orderBy(desc(releases.sortOrder));
  } catch (error) {
    console.error("Failed to fetch featured releases:", error);
    return [];
  }
}
/**
 * Get upcoming shows (starts_at >= now, is_published = true)
 * Ordered by date ascending (soonest first)
 */
export async function getUpcomingShows(): Promise<Show[]> {
  try {
    const now = new Date();

    return await db
      .select()
      .from(shows)
      .where(
        and(
          gte(shows.startsAt, now),
          eq(shows.isPublished, true)
        )
      )
      .orderBy(asc(shows.startsAt));
  } catch (error) {
    console.error("Failed to fetch upcoming shows:", error);
    return [];
  }
}

/**
 * Get past shows (starts_at < now, is_published = true)
 * Ordered by date descending (most recent first)
 */
export async function getPastShows(): Promise<Show[]> {
  try {
    const now = new Date();

    return await db
      .select()
      .from(shows)
      .where(
        and(
          lt(shows.startsAt, now),
          eq(shows.isPublished, true)
        )
      )
      .orderBy(desc(shows.startsAt));
  } catch (error) {
    console.error("Failed to fetch past shows:", error);
    return [];
  }
}
/**
 * Get the latest release (non-upcoming, has release_date, most recent)
 */
export async function getLatestRelease(): Promise<Release | null> {
  try {
    const result = await db
      .select()
      .from(releases)
      .where(
        and(
          eq(releases.isUpcoming, false),
          sql`${releases.releaseDate} IS NOT NULL`
        )
      )
      .orderBy(desc(releases.releaseDate), desc(releases.sortOrder))
      .limit(1);

    return result[0] || null;
  } catch (error) {
    console.error("Failed to fetch latest release:", error);
    return null;
  }
}

/**
 * Get the upcoming release (is_upcoming = true, usually "My Baby Man")
 */
export async function getUpcomingRelease(): Promise<Release | null> {
  try {
    const result = await db
      .select()
      .from(releases)
      .where(eq(releases.isUpcoming, true))
      .orderBy(desc(releases.sortOrder))
      .limit(1);

    return result[0] || null;
  } catch (error) {
    console.error("Failed to fetch upcoming release:", error);
    return null;
  }
}
