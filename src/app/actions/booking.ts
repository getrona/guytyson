"use server";

import { db } from "@/db";
import { bookingRequests } from "@/db/schema";
import { bookingSchema, type BookingFormData } from "@/lib/validation/booking";
import { sendBookingNotification, sendBookingConfirmation } from "@/lib/email";
import { headers } from "next/headers";
import crypto from "crypto";
import { sql } from "drizzle-orm";

/**
 * Hash an IP address with a secret for rate limiting
 */
function hashIp(ip: string): string {
  const secret = process.env.ADMIN_SESSION_SECRET || "default-secret";
  return crypto.createHash("sha256").update(ip + secret).digest("hex");
}

/**
 * Generate a random 32-character token
 */
function generateToken(): string {
  return crypto.randomBytes(16).toString("hex");
}

/**
 * Check rate limit: max 5 bookings per hour per IP
 */
async function checkRateLimit(ipHash: string): Promise<boolean> {
  const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);

  const result = await db
    .select({ count: sql<number>`count(*)` })
    .from(bookingRequests)
    .where(
      sql`${bookingRequests.ipHash} = ${ipHash} AND ${bookingRequests.createdAt} > ${oneHourAgo}`
    );

  const count = Number(result[0]?.count || 0);
  return count < 5;
}

interface SubmitBookingResult {
  success: boolean;
  error?: string;
  bookingId?: string;
}

export async function submitBooking(
  locale: string,
  data: BookingFormData
): Promise<SubmitBookingResult> {
  try {
    // 1. Validate data
    const validated = bookingSchema.parse(data);

    // 2. Honeypot check
    if (validated.website && validated.website.length > 0) {
      // Silent fail for bots
      return { success: false, error: "generic" };
    }

    // 3. Get client IP
    const headersList = await headers();
    const forwarded = headersList.get("x-forwarded-for");
    const ip = forwarded ? forwarded.split(",")[0] : "unknown";
    const ipHash = hashIp(ip);

    // 4. Rate limit check
    const withinLimit = await checkRateLimit(ipHash);
    if (!withinLimit) {
      return { success: false, error: "rateLimit" };
    }

    // 5. Generate public token
    const publicToken = generateToken();

    // 6. Insert into database
    const [booking] = await db
      .insert(bookingRequests)
      .values({
        publicToken,
        status: "new",
        locale: locale as "fr" | "ht" | "en" | "es",
        // Event
        eventType: validated.eventType,
        eventDate: validated.eventDate,
        startTime: validated.startTime || null,
        venueName: validated.venueName || null,
        city: validated.city,
        country: validated.country,
        attendanceRange: validated.attendanceRange,
        setting: validated.setting || null,
        // Performance & budget
        performanceFormat: validated.performanceFormat,
        setLengthMin: parseInt(validated.setLengthMin, 10),
        budgetAmount: validated.budgetAmount.toString(),
        budgetCurrency: validated.budgetCurrency,
        included: validated.included,
        message: validated.message || null,
        // Contact
        contactName: validated.contactName,
        organization: validated.organization || null,
        email: validated.email,
        phone: validated.phone || null,
        referralSource: validated.referralSource || null,
        // Rate limiting
        ipHash,
      })
      .returning();

    // 7. Send emails
    const adminUrl = `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/admin/bookings/${booking.id}`;

    await Promise.all([
      // Team notification
      sendBookingNotification({
        bookingId: booking.id,
        eventType: validated.eventType,
        eventDate: validated.eventDate,
        city: validated.city,
        country: validated.country,
        venue: validated.venueName,
        attendance: validated.attendanceRange,
        format: validated.performanceFormat,
        setLength: validated.setLengthMin,
        budgetAmount: validated.budgetAmount,
        budgetCurrency: validated.budgetCurrency,
        included: validated.included,
        message: validated.message,
        contactName: validated.contactName,
        organization: validated.organization,
        email: validated.email,
        phone: validated.phone,
        preferredLanguage: validated.preferredLanguage,
        referralSource: validated.referralSource,
        adminUrl,
      }),
      // Client confirmation
      sendBookingConfirmation({
        contactName: validated.contactName,
        eventDate: validated.eventDate,
        city: validated.city,
        locale: validated.preferredLanguage,
        clientEmail: validated.email,
      }),
    ]);

    return { success: true, bookingId: booking.id };
  } catch (error) {
    console.error("Booking submission error:", error);

    if (error instanceof Error && error.message.includes("datePast")) {
      return { success: false, error: "datePast" };
    }
    if (error instanceof Error && error.message.includes("email")) {
      return { success: false, error: "email" };
    }

    return { success: false, error: "generic" };
  }
}
