"use server";

import Stripe from "stripe";
import { db } from "@/db";
import { bookingRequests } from "@/db/schema";
import { eq } from "drizzle-orm";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error("STRIPE_SECRET_KEY is not defined");
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2026-11-18.endive" as any,
});

export async function createCheckoutSession(
  bookingId: string,
  kind: "deposit" | "balance",
  locale: string
): Promise<{ url?: string; error?: string }> {
  try {
    // Fetch booking from DB
    const booking = await db
      .select()
      .from(bookingRequests)
      .where(eq(bookingRequests.id, bookingId))
      .limit(1)
      .then((res) => res[0]);

    if (!booking) {
      return { error: "Booking not found" };
    }

    // Verify booking is in correct state
    if (kind === "deposit" && booking.status !== "quoted") {
      return { error: "Booking not in quoted state" };
    }

    if (kind === "balance" && !booking.balanceEnabled) {
      return { error: "Balance payment not enabled yet" };
    }

    // Get amount from DB (never trust client)
    const amountCents =
      kind === "deposit" ? booking.depositCents : booking.balanceCents;
    const currency = booking.currency || "USD";

    if (!amountCents || amountCents <= 0) {
      return { error: "Invalid amount" };
    }

    // Map locale to Stripe locale (ht -> fr fallback)
    const stripeLocale =
      locale === "ht" ? "fr" : (locale as Stripe.Checkout.SessionCreateParams.Locale);

    // Create Stripe Checkout Session
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: booking.email,
      line_items: [
        {
          price_data: {
            currency: currency.toLowerCase(),
            unit_amount: amountCents,
            product_data: {
              name: `Guy Tyson — ${booking.city}, ${booking.eventDate}`,
              description: kind === "deposit" ? "Deposit (50%)" : "Balance (50%)",
            },
          },
          quantity: 1,
        },
      ],
      metadata: {
        bookingId,
        kind,
      },
      success_url: `${siteUrl}/${locale}/booking/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/${locale}/booking/cancel`,
      locale: stripeLocale,
    });

    return { url: session.url || undefined };
  } catch (error) {
    console.error("Failed to create checkout session:", error);
    return { error: "Failed to create checkout session" };
  }
}
