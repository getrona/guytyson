import { notFound } from "next/navigation";
import { db } from "@/db";
import { bookingRequests } from "@/db/schema";
import { eq } from "drizzle-orm";
import { PaymentPage } from "@/components/booking/PaymentPage";

export const metadata = {
  title: "Payment",
};

export default async function BookingPayPage({
  params,
}: {
  params: Promise<{ locale: string; token: string }>;
}) {
  const { locale, token } = await params;

  const booking = await db
    .select()
    .from(bookingRequests)
    .where(eq(bookingRequests.publicToken, token))
    .limit(1)
    .then((res) => res[0]);

  if (!booking) {
    notFound();
  }

  // Check if quote is expired (7 days)
  const isExpired =
    booking.status === "quoted" &&
    booking.quotedAt &&
    Date.now() - new Date(booking.quotedAt).getTime() > 7 * 24 * 60 * 60 * 1000;

  return <PaymentPage booking={booking} isExpired={isExpired || false} locale={locale} />;
}
