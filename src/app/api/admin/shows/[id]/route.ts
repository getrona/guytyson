import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { db } from "@/db";
import { shows } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await params;
    const body = await request.json();

    const updates: any = {};
    if (body.isPublished !== undefined) updates.isPublished = body.isPublished;

    await db.update(shows).set(updates).where(eq(shows.id, id));

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to update show:", error);
    return NextResponse.json({ error: "Failed to update show" }, { status: 500 });
  }
}
