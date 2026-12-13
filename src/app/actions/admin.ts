"use server";

import { redirect } from "next/navigation";
import { verifyAdminPassword, setAdminSession, clearAdminSession, isAdminAuthenticated } from "@/lib/auth";
import { db } from "@/db";
import { bookingRequests, payments } from "@/db/schema";
import { eq } from "drizzle-orm";
import { sendDepositLink } from "@/lib/email";

export async function loginAdmin(password: string): Promise<{ success: boolean; error?: string }> {
  if (!verifyAdminPassword(password)) {
    return { success: false, error: "Invalid password" };
  }

  await setAdminSession();
  return { success: true };
}

export async function logoutAdmin() {
  await clearAdminSession();
  redirect("/admin/login");
}

/**
 * Middleware to protect admin actions
 */
export async function requireAdmin() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    throw new Error("Unauthorized");
  }
}

/**
 * Send deposit payment link to client
 */
export async function sendDepositLinkAction(bookingId: string): Promise<{ success: boolean; error?: string }> {
  await requireAdmin();

  try {
    // Fetch booking
    const booking = await db
      .select()
      .from(bookingRequests)
      .where(eq(bookingRequests.id, bookingId))
      .limit(1)
      .then((res) => res[0]);

    if (!booking) {
      return { success: false, error: "Booking not found" };
    }

    if (!booking.agreedFeeCents) {
      return { success: false, error: "Agreed fee not set" };
    }

    // Calculate deposit and balance
    const depositCents = Math.round(booking.agreedFeeCents / 2);
    const balanceCents = booking.agreedFeeCents - depositCents;

    // Update booking status and amounts
    await db
      .update(bookingRequests)
      .set({
        status: "quoted",
        quotedAt: new Date(),
        depositCents,
        balanceCents,
      })
      .where(eq(bookingRequests.id, bookingId));

    // Generate payment URL
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    const paymentUrl = `${siteUrl}/${booking.locale}/booking/pay/${booking.publicToken}`;

    // Send email
    await sendDepositLink({
      contactName: booking.contactName,
      eventDate: booking.eventDate,
      city: booking.city,
      agreedFee: booking.agreedFeeCents / 100,
      currency: booking.currency || "USD",
      depositAmount: depositCents / 100,
      paymentUrl,
      locale: booking.locale,
      clientEmail: booking.email,
    });

    return { success: true };
  } catch (error) {
    console.error("Failed to send deposit link:", error);
    return { success: false, error: "Failed to send deposit link" };
  }
}

/**
 * Enable balance payment and send link to client
 */
export async function enableBalancePaymentAction(bookingId: string): Promise<{ success: boolean; error?: string }> {
  await requireAdmin();

  try {
    const booking = await db
      .select()
      .from(bookingRequests)
      .where(eq(bookingRequests.id, bookingId))
      .limit(1)
      .then((res) => res[0]);

    if (!booking) {
      return { success: false, error: "Booking not found" };
    }

    if (booking.status !== "deposit_paid") {
      return { success: false, error: "Deposit must be paid first" };
    }

    // Enable balance payment
    await db
      .update(bookingRequests)
      .set({ balanceEnabled: true })
      .where(eq(bookingRequests.id, bookingId));

    // Send email with payment link
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    const paymentUrl = `${siteUrl}/${booking.locale}/booking/pay/${booking.publicToken}`;

    await sendDepositLink({
      contactName: booking.contactName,
      eventDate: booking.eventDate,
      city: booking.city,
      agreedFee: booking.agreedFeeCents! / 100,
      currency: booking.currency || "USD",
      depositAmount: booking.balanceCents! / 100, // Send balance amount
      paymentUrl,
      locale: booking.locale,
      clientEmail: booking.email,
    });

    return { success: true };
  } catch (error) {
    console.error("Failed to enable balance payment:", error);
    return { success: false, error: "Failed to enable balance payment" };
  }
}

/**
 * Mark balance as paid offline
 */
export async function markBalancePaidOfflineAction(
  bookingId: string,
  offlineMethod: string,
  reference?: string
): Promise<{ success: boolean; error?: string }> {
  await requireAdmin();

  try {
    const booking = await db
      .select()
      .from(bookingRequests)
      .where(eq(bookingRequests.id, bookingId))
      .limit(1)
      .then((res) => res[0]);

    if (!booking) {
      return { success: false, error: "Booking not found" };
    }

    if (!booking.balanceCents) {
      return { success: false, error: "Balance amount not set" };
    }

    // Insert offline payment record
    await db.insert(payments).values({
      bookingId,
      kind: "balance",
      method: "offline",
      offlineMethod,
      reference: reference || null,
      amountCents: booking.balanceCents,
      currency: booking.currency || "USD",
    });

    // Update booking status
    await db
      .update(bookingRequests)
      .set({ status: "balance_paid" })
      .where(eq(bookingRequests.id, bookingId));

    return { success: true };
  } catch (error) {
    console.error("Failed to mark balance paid:", error);
    return { success: false, error: "Failed to mark balance paid" };
  }
}

/**
 * Mark booking as completed
 */
export async function markBookingCompletedAction(bookingId: string): Promise<{ success: boolean; error?: string }> {
  await requireAdmin();

  try {
    await db
      .update(bookingRequests)
      .set({ status: "completed" })
      .where(eq(bookingRequests.id, bookingId));

    return { success: true };
  } catch (error) {
    console.error("Failed to mark booking completed:", error);
    return { success: false, error: "Failed to mark booking completed" };
  }
}
