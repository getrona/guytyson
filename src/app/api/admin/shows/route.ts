import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { db } from "@/db";
import { shows } from "@/db/schema";
import { desc } from "drizzle-orm";

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const allShows = await db.select().from(shows).orderBy(desc(shows.startsAt));

    return NextResponse.json({ shows: allShows });
  } catch (error) {
    console.error("Failed to fetch shows:", error);
    return NextResponse.json({ error: "Failed to fetch shows" }, { status: 500 });
  }
}
