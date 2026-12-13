import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { db } from "@/db";
import { bookingRequests, payments } from "@/db/schema";
import { eq } from "drizzle-orm";
import { sendPaymentReceipt } from "@/lib/email";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function getStripe() {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error("STRIPE_SECRET_KEY not configured");
  }
  return new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: "2026-11-18.endive" as any,
  });
}

export async function POST(request: NextRequest) {
  if (!process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "Webhook secret not configured" }, { status: 500 });
  }

  const stripe = getStripe();
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "No signature" }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  // Handle checkout.session.completed
  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;

    try {
      const { bookingId, kind } = session.metadata as {
        bookingId: string;
        kind: "deposit" | "balance";
      };

      if (!bookingId || !kind) {
        console.error("Missing metadata in session:", session.id);
        return NextResponse.json({ received: true });
      }

      // Fetch booking
      const booking = await db
        .select()
        .from(bookingRequests)
        .where(eq(bookingRequests.id, bookingId))
        .limit(1)
        .then((res) => res[0]);

      if (!booking) {
        console.error("Booking not found:", bookingId);
        return NextResponse.json({ received: true });
      }

      // Insert payment record (idempotent on stripe_session_id)
      const existingPayment = await db
        .select()
        .from(payments)
        .where(eq(payments.stripeSessionId, session.id))
        .limit(1)
        .then((res) => res[0]);

      if (!existingPayment) {
        await db.insert(payments).values({
          bookingId,
          kind,
          method: "stripe",
          amountCents: session.amount_total || 0,
          currency: (session.currency || "USD").toUpperCase(),
          stripeSessionId: session.id,
          stripePaymentIntent: session.payment_intent as string,
        });

        // Update booking status
        const newStatus = kind === "deposit" ? "deposit_paid" : "balance_paid";
        await db
          .update(bookingRequests)
          .set({ status: newStatus })
          .where(eq(bookingRequests.id, bookingId));

        // Send receipt emails (client + team)
        await sendPaymentReceipt({
          contactName: booking.contactName,
          eventDate: booking.eventDate,
          city: booking.city,
          amount: (session.amount_total || 0) / 100,
          currency: (session.currency || "USD").toUpperCase(),
          paymentKind: kind,
          locale: booking.locale,
          clientEmail: booking.email,
          teamCopy: true,
        });
      }

      return NextResponse.json({ received: true });
    } catch (error) {
      console.error("Error processing webhook:", error);
      return NextResponse.json({ error: "Processing failed" }, { status: 500 });
    }
  }

  // Ignore other event types
  return NextResponse.json({ received: true });
}
