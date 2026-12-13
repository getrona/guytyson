"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { FadeUp } from "@/components/ui/FadeUp";
import { createCheckoutSession } from "@/app/actions/payment";
import type { BookingRequest } from "@/db/schema";

interface PaymentPageProps {
  booking: BookingRequest;
  isExpired: boolean;
  locale: string;
}

export function PaymentPage({ booking, isExpired, locale }: PaymentPageProps) {
  const t = useTranslations("pay");
  const [isProcessing, setIsProcessing] = useState(false);

  const depositPaid = ["deposit_paid", "balance_paid", "completed"].includes(booking.status);
  const balancePaid = ["balance_paid", "completed"].includes(booking.status);

  const agreedFee = booking.agreedFeeCents ? booking.agreedFeeCents / 100 : 0;
  const depositAmount = booking.depositCents ? booking.depositCents / 100 : 0;
  const balanceAmount = booking.balanceCents ? booking.balanceCents / 100 : 0;
  const currency = booking.currency || "USD";

  const handlePayDeposit = async () => {
    setIsProcessing(true);
    try {
      const result = await createCheckoutSession(booking.id, "deposit", locale);
      if (result.url) {
        window.location.href = result.url;
      } else {
        alert(result.error || "Failed to create checkout session");
        setIsProcessing(false);
      }
    } catch (error) {
      alert("Something went wrong");
      setIsProcessing(false);
    }
  };

  const handlePayBalance = async () => {
    setIsProcessing(true);
    try {
      const result = await createCheckoutSession(booking.id, "balance", locale);
      if (result.url) {
        window.location.href = result.url;
      } else {
        alert(result.error || "Failed to create checkout session");
        setIsProcessing(false);
      }
    } catch (error) {
      alert("Something went wrong");
      setIsProcessing(false);
    }
  };

  if (isExpired) {
    return (
      <div className="min-h-screen py-24 md:py-32 px-4 md:px-6 lg:px-12">
        <div className="max-w-2xl mx-auto text-center">
          <FadeUp>
            <div className="text-6xl mb-6">⏱</div>
            <h1 className="font-serif text-4xl md:text-5xl mb-6">
              Link expired
            </h1>
            <p className="text-xl text-bone/80 mb-8">
              This payment link has expired (7 days). Please contact us for a new link.
            </p>
            <Button
              as="a"
              href={`mailto:${process.env.NEXT_PUBLIC_BOOKING_EMAIL || "booking@guytyson.com"}`}
              variant="primary"
            >
              Contact us
            </Button>
          </FadeUp>
        </div>
      </div>
    );
  }

  if (balancePaid) {
    return (
      <div className="min-h-screen py-24 md:py-32 px-4 md:px-6 lg:px-12">
        <div className="max-w-2xl mx-auto text-center">
          <FadeUp>
            <div className="text-6xl mb-6">✓</div>
            <h1 className="font-serif text-4xl md:text-5xl text-gold mb-6">
              {t("fullyPaid")}
            </h1>
            <p className="text-xl text-bone/80">
              We look forward to performing at your event.
            </p>
          </FadeUp>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-24 md:py-32 px-4 md:px-6 lg:px-12">
      <div className="max-w-3xl mx-auto">
        <FadeUp>
          <div className="text-center mb-12">
            <MonoLabel className="text-gold mb-4">{t("title")}</MonoLabel>
            <h1 className="font-serif text-4xl md:text-6xl mb-6">
              Guy Tyson
            </h1>
          </div>
        </FadeUp>

        {/* Event summary */}
        <FadeUp delay={0.1}>
          <div className="bg-night/50 border border-smoke p-6 md:p-8 mb-8">
            <h2 className="font-serif text-2xl mb-4">Event</h2>
            <dl className="space-y-3">
              <div>
                <dt className="text-sm text-ash">Date</dt>
                <dd className="text-lg">{booking.eventDate}</dd>
              </div>
              <div>
                <dt className="text-sm text-ash">Location</dt>
                <dd className="text-lg">
                  {booking.city}, {booking.country}
                </dd>
              </div>
              {booking.venueName && (
                <div>
                  <dt className="text-sm text-ash">Venue</dt>
                  <dd className="text-lg">{booking.venueName}</dd>
                </div>
              )}
            </dl>
          </div>
        </FadeUp>

        {/* Payment breakdown */}
        <FadeUp delay={0.2}>
          <div className="bg-night/50 border border-smoke p-6 md:p-8 mb-8">
            <h2 className="font-serif text-2xl mb-6">Payment</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-baseline pb-4 border-b border-smoke">
                <span className="text-ash">{t("agreedFee")}</span>
                <span className="text-2xl font-mono text-gold">
                  {agreedFee.toFixed(2)} {currency}
                </span>
              </div>

              <div className="flex justify-between items-baseline">
                <span>{t("depositNow")}</span>
                <span className="text-xl font-mono">
                  {depositAmount.toFixed(2)} {currency}
                </span>
              </div>

              <div className="flex justify-between items-baseline">
                <span>{t("balanceLater")}</span>
                <span className="text-xl font-mono">
                  {balanceAmount.toFixed(2)} {currency}
                </span>
              </div>
            </div>

            {depositPaid ? (
              <div className="bg-green-500/10 border border-green-500/30 p-4 mb-6">
                <p className="text-green-400 font-medium">✓ {t("depositPaid")}</p>
              </div>
            ) : (
              <Button
                onClick={handlePayDeposit}
                variant="primary"
                disabled={isProcessing}
                className="w-full mb-4"
              >
                {isProcessing ? "Processing..." : t("payDeposit")}
              </Button>
            )}

            {depositPaid && booking.balanceEnabled && (
              <Button
                onClick={handlePayBalance}
                variant="primary"
                disabled={isProcessing}
                className="w-full"
              >
                {isProcessing ? "Processing..." : t("payBalance")}
              </Button>
            )}
          </div>
        </FadeUp>

        {/* Terms */}
        <FadeUp delay={0.3}>
          <div className="bg-night/50 border border-smoke p-6 md:p-8">
            <h3 className="font-mono text-xs uppercase text-ash mb-4">
              {t("terms")}
            </h3>
            <p className="text-sm text-bone/80">
              The deposit is non-refundable within 14 days of the event date,
              unless the artist cancels. The balance is due before or on the day
              of the performance.
            </p>
          </div>
        </FadeUp>
      </div>
    </div>
  );
}
