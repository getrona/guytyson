import { Resend } from "resend";
import { render } from "@react-email/components";
import BookingNotification from "@/emails/BookingNotification";
import BookingConfirmation from "@/emails/BookingConfirmation";
import DepositLink from "@/emails/DepositLink";
import PaymentReceipt from "@/emails/PaymentReceipt";

function getResend() {
  if (!process.env.RESEND_API_KEY) {
    throw new Error("RESEND_API_KEY is not defined");
  }
  return new Resend(process.env.RESEND_API_KEY);
}

interface BookingNotificationData {
  bookingId: string;
  eventType: string;
  eventDate: string;
  city: string;
  country: string;
  venue?: string;
  attendance: string;
  format: string;
  setLength: string;
  budgetAmount: number;
  budgetCurrency: string;
  included: string[];
  message?: string;
  contactName: string;
  organization?: string;
  email: string;
  phone?: string;
  preferredLanguage: string;
  referralSource?: string;
  adminUrl: string;
}

interface BookingConfirmationData {
  contactName: string;
  eventDate: string;
  city: string;
  locale: "fr" | "ht" | "en" | "es";
  clientEmail: string;
}

/**
 * Send booking notification to the team
 */
export async function sendBookingNotification(data: BookingNotificationData) {
  const resend = getResend();
  const html = await render(BookingNotification(data));

  return await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL || "booking@guytyson.com",
    to: process.env.BOOKING_NOTIFY_EMAIL || "booking@guytyson.com",
    subject: `🎵 Nouvelle demande de booking — ${data.city}, ${data.eventDate}`,
    html,
  });
}

/**
 * Send booking confirmation to the client
 */
export async function sendBookingConfirmation(data: BookingConfirmationData) {
  const resend = getResend();
  const html = await render(
    BookingConfirmation({
      contactName: data.contactName,
      eventDate: data.eventDate,
      city: data.city,
      locale: data.locale,
    })
  );

  const subjects = {
    fr: "Demande de booking reçue — Guy Tyson",
    ht: "Nou resevwa demann booking ou a — Guy Tyson",
    en: "Booking request received — Guy Tyson",
    es: "Solicitud recibida — Guy Tyson",
  };

  return await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL || "booking@guytyson.com",
    to: data.clientEmail,
    subject: subjects[data.locale],
    html,
  });
}

interface DepositLinkData {
  contactName: string;
  eventDate: string;
  city: string;
  agreedFee: number;
  currency: string;
  depositAmount: number;
  paymentUrl: string;
  locale: "fr" | "ht" | "en" | "es";
  clientEmail: string;
}

/**
 * Send deposit payment link to client
 */
export async function sendDepositLink(data: DepositLinkData) {
  const resend = getResend();
  const html = await render(
    DepositLink({
      contactName: data.contactName,
      eventDate: data.eventDate,
      city: data.city,
      agreedFee: data.agreedFee,
      currency: data.currency,
      depositAmount: data.depositAmount,
      paymentUrl: data.paymentUrl,
      locale: data.locale,
    })
  );

  const subjects = {
    fr: "Votre lien de paiement — Guy Tyson",
    ht: "Lyen peman ou a — Guy Tyson",
    en: "Your payment link — Guy Tyson",
    es: "Tu enlace de pago — Guy Tyson",
  };

  return await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL || "booking@guytyson.com",
    to: data.clientEmail,
    subject: subjects[data.locale],
    html,
  });
}

interface PaymentReceiptData {
  contactName: string;
  eventDate: string;
  city: string;
  amount: number;
  currency: string;
  paymentKind: "deposit" | "balance";
  locale: "fr" | "ht" | "en" | "es";
  clientEmail: string;
  teamCopy?: boolean;
}

/**
 * Send payment receipt to client (and optionally team)
 */
export async function sendPaymentReceipt(data: PaymentReceiptData) {
  const resend = getResend();
  const html = await render(
    PaymentReceipt({
      contactName: data.contactName,
      eventDate: data.eventDate,
      city: data.city,
      amount: data.amount,
      currency: data.currency,
      paymentKind: data.paymentKind,
      locale: data.locale,
    })
  );

  const subjects = {
    fr:
      data.paymentKind === "deposit"
        ? "Paiement reçu — Acompte"
        : "Paiement reçu — Solde",
    ht:
      data.paymentKind === "deposit"
        ? "Peman resevwa — Avans"
        : "Peman resevwa — Rès",
    en:
      data.paymentKind === "deposit"
        ? "Payment received — Deposit"
        : "Payment received — Balance",
    es:
      data.paymentKind === "deposit"
        ? "Pago recibido — Anticipo"
        : "Pago recibido — Saldo",
  };

  const recipients = data.teamCopy
    ? [data.clientEmail, process.env.BOOKING_NOTIFY_EMAIL || "booking@guytyson.com"]
    : [data.clientEmail];

  return await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL || "booking@guytyson.com",
    to: recipients,
    subject: subjects[data.locale],
    html,
  });
}
