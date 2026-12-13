import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { db } from "@/db";
import { bookingRequests } from "@/db/schema";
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
    if (body.status) updates.status = body.status;
    if (body.adminNotes !== undefined) updates.adminNotes = body.adminNotes;
    if (body.agreedFeeCents !== undefined) updates.agreedFeeCents = body.agreedFeeCents;
    if (body.currency) updates.currency = body.currency;

    await db.update(bookingRequests).set(updates).where(eq(bookingRequests.id, id));

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to update booking:", error);
    return NextResponse.json({ error: "Failed to update booking" }, { status: 500 });
  }
}
