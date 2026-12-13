import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { db } from "@/db";
import { releases } from "@/db/schema";
import { desc } from "drizzle-orm";

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const allReleases = await db
      .select()
      .from(releases)
      .orderBy(desc(releases.sortOrder));

    return NextResponse.json({ releases: allReleases });
  } catch (error) {
    console.error("Failed to fetch releases:", error);
    return NextResponse.json({ error: "Failed to fetch releases" }, { status: 500 });
  }
}
